"""Original UK PPL(A) flight planning and performance exercises."""

Q = [
    # Form 1
    (
        "A UK half-million chart marks a mast with italic 1460 and bracketed 380. What is ground elevation there?",
        "1080 ft AMSL", ["1460 ft AMSL", "1840 ft AMSL", "380 ft AMSL"],
        "The mast top is 1460 ft above mean sea level and 380 ft above local ground. Subtract the height from the top elevation to get 1080 ft AMSL.",
        "F137 UK 1:500,000 legend Obstacles",
    ),
    ("Your UK briefing covers departure and destination alone. Which extra NOTAM selection targets hazards in a corridor either side of the track?",
     "Narrow route bulletin",
     ["Alternate aerodrome bulletin", "Departure aerodrome bulletin", "Destination area chart supplement"],
     "A narrow route bulletin selects notices along the flight path. Aerodrome briefings can miss activity between the fields, such as a temporary restriction across the route.",
     "F153 UK AIP GEN 3.1 para 3.8.1, Skyway p32"),
    (
        "A TAF gives BKN018 at a field 460 ft AMSL. What altitude is the forecast cloud base?",
        "2260 ft AMSL", ["1340 ft AMSL", "1800 ft AMSL", "2060 ft AMSL"],
        "The group gives broken cloud with a base 1800 ft above aerodrome level. Add the field elevation of 460 ft to obtain 2260 ft AMSL.",
        "F158 Skyway p38 TAFs and METARs, GetMet v6 pp4-6,8-10",
    ),
    (
        "Which UK domestic VFR flight requires a plan under SERA's night rule?",
        "Night trip beyond the aerodrome vicinity", ["Night circuit within the aerodrome vicinity", "Day trip beyond the aerodrome vicinity", "Day circuit within the aerodrome vicinity"],
        "UK SERA.4001 requires a plan for a flight intended to operate at night if it leaves the vicinity of an aerodrome. The rule does not set a circuit count.",
        "F163 SERA.4001(b)(6)",
    ),
    (
        "A navigation log shows 54 NM at a groundspeed of 108 kt. What time should you allow?",
        "30 minutes", ["25 minutes", "35 minutes", "40 minutes"],
        "Divide the distance by the groundspeed to obtain half an hour. Multiply by 60 for a log entry of 30 minutes.",
        "F180 PHAK 16-11 to 16-12",
    ),
    # Form 2
    (
        "In a UK AIP aerodrome entry, which section lists tower and approach communication channels?",
        "AD 2.18", ["AD 2.19", "AD 2.13", "AD 2.22"],
        "AD 2.18 lists ATS communication facilities. AD 2.19 lists radio navigation and landing aids, which serve a different purpose.",
        "F144 UK AIP EGKB AD 2.18,2.19",
    ),
    (
        "A NOTAM announces a temporary UK flying restriction for an event. Which AIC colour normally carries further details?",
        "Mauve", ["Yellow", "Green", "Pink"],
        "The UK uses Mauve circulars for restrictions under the Restriction of Flying Regulations. Read the event details with the current NOTAM when checking the planned route.",
        "F149 UK AIP GEN 3.1 para 3.5.3, Skyway p32",
    ),
    (
        "For runway planning, what does the surface wind group 24012KT in a UK METAR mean?",
        "From 240 degrees true at 12 kt", ["From 240 degrees magnetic at 12 kt", "Towards 240 degrees true at 12 kt", "Towards 240 degrees magnetic at 12 kt"],
        "METAR wind direction uses true north and gives the direction from which the wind blows. Put the runway direction on the same reference before finding the components.",
        "F160 UK AIP GEN 3.5 para 3.1.1.2, Skyway p38, GetMet v6 p8",
    ),
    (
        "Estimated elapsed time is 95 minutes and endurance is 155 minutes. Which ICAO flight plan time entries fit?",
        "Item 16 0135, Item 19 0235", ["Item 16 0235, Item 19 0135", "Item 16 0155, Item 19 0255", "Item 16 0255, Item 19 0155"],
        "Write hours and minutes as four figures. Route time is 1 hour 35 minutes in Item 16. Fuel endurance is 2 hours 35 minutes in Item 19.",
        "F171 SS20c pp6-7 Items 16 and 19",
    ),
    (
        "Track is 083 degrees true with a 7 degree left wind correction. What true heading should you fly?",
        "076 degrees", ["090 degrees", "083 degrees", "069 degrees"],
        "A left correction decreases the heading measured clockwise from north. Subtract 7 degrees from 083 to obtain 076 degrees true.",
        "F177 PHAK 16-8 to 16-10,16-17 to 16-20",
    ),
    # Form 3
    (
        "What is the highest altitude below a 3200 ft control area base that meets CAA Take 2 advice vertically?",
        "3000 ft", ["3100 ft", "2700 ft", "2950 ft"],
        "The CAA recommends 200 ft vertically or 2 NM laterally to reduce infringement risk. Subtract 200 ft from the base of 3200 ft to find the vertical planning limit here.",
        "F140 Skyway p45",
    ),
    (
        "A UK NOTAM starts at 2704091430. When does the restriction begin in UTC?",
        "9 April 2027 at 1430", ["4 September 2027 at 1430", "9 April 2027 at 1330", "4 September 2027 at 1330"],
        "Read the pairs as year, month, day, hour and minute. The time is already UTC, so no summer time adjustment is needed.",
        "F151 UK AIP GEN 3.1 para 3.6.3.6",
    ),
    (
        "The destination forecast meets VFR minima. Which other weather check does UK Part-NCO require to continue under VFR?",
        "Route minima at the planned times of use", ["Departure minima at the estimated arrival time", "Route minima at the original departure time", "Destination minima at the original departure time"],
        "Under NCO.OP.160(a), the latest information must indicate conditions at or above applicable minima on the route and at destination when each will be used. A good destination alone is insufficient.",
        "F156 NCO.OP.160(a)",
    ),
    (
        "A UK abbreviated plan by radio for a zone crossing includes call sign, type and level. Which points normally complete it?",
        "Planned entry and exit points", ["Departure and arrival points", "Start and end of climb", "Destination and alternate"],
        "The abbreviated plan covers the portion requiring clearance. The controller normally needs the intended entry and exit points as well as call sign, aircraft type and level.",
        "F165 UK AIP ENR 1.10 para 1.4.1",
    ),
    ("Which Skyway Code backup helps a pilot plot a visual fix if a moving map loses power?",
     "A VFR chart showing the planned track",
     ["A destination plate showing the circuit", "A flight log showing the planned leg times", "A wind chart showing cruising levels"],
     "Use a current VFR chart with the route plotted. The pilot can compare ground features against the track. A flight log supports timing but does not show the surrounding terrain.",
     "F188 Skyway pp30,42, SSL29 pp8-10, ORS9 0053 pp104-105"),
    # Form 4
    ("A route measures 7.6 cm on a chart at 1 to 500000. How far is that on the ground?",
     "38 km",
     ["19 km", "3.8 km", "1.9 km"],
     "At this scale 1 cm represents 500000 cm, or 5 km. Multiplying 7.6 by 5 gives a ground distance of 38 km.",
     "F136 UK AIP GEN 3.2 para 4.2.1, PHAK 16-2"),
    (
        "Four months of temporary taxiway works need detailed diagrams. Which UK AIS publication normally carries the full change?",
        "An AIP Supplement", ["An AIP Amendment", "A Yellow AIC", "A permanent NOTAM"],
        "An AIP Supplement normally covers temporary changes lasting three months or longer and shorter changes needing extensive text or graphics. A NOTAM may point to the supplement.",
        "F148 UK AIP GEN 3.1 para 3.4.1, Skyway p31",
    ),
    ("A TAF includes PROB30 TEMPO 1412/1416 3000. What does it forecast during 1200 to 1600 UTC on the 14th?",
     "30% chance of temporary 3000 m visibility",
     ["30% chance of continuous 3000 m visibility", "3000 m visibility for 30% of the period", "3000 m visibility for 30 minutes each hour"],
     "PROB30 gives a 30% probability of the temporary conditions occurring within this period. It gives neither their duration nor the probability at an individual minute.",
     "F159 Skyway p38 TAFs and METARs, GetMet v6 pp4-6,8-10"),
    (
        "TAS is 98 kt with 112 kt groundspeed. What cruising speed belongs in ICAO Item 15?",
        "N0098", ["N0112", "K0098", "K0112"],
        "Enter the cruising true airspeed in knots as N followed by four digits. The wind-adjusted groundspeed belongs in the navigation calculations.",
        "F169 SS20c p6 Item 15",
    ),
    (
        "Two fixes 36 NM apart take 24 minutes. What groundspeed should guide the next leg if conditions persist?",
        "90 kt", ["80 kt", "100 kt", "108 kt"],
        "The time between fixes is 24 divided by 60 = 0.4 hours. Divide 36 NM by 0.4 hours to get 90 kt over the ground.",
        "F182 PHAK 16-11 to 16-12,16-20 to 16-21",
    ),
    # Form 5
    (
        "Where in the UK AIP would you look up an en-route VOR's identifier, frequency and published coverage?",
        "ENR 4.1", ["ENR 1.10", "GEN 3.5", "GEN 3.2"],
        "ENR 4.1 lists radio navigation aids along the route. The table also shows operating hours, coordinates and remarks on coverage or use.",
        "F145 UK AIP ENR 4.1 table",
    ),
    (
        "A closure NOTAM shows EST after the expiry time. Under UK AIP guidance, when does it lapse?",
        "When cancelled or replaced", ["At the estimated minute shown", "At the end of that UTC day", "When the next bulletin appears"],
        "EST signals an estimated end. The notice remains in force until a cancellation or replacement is issued. Check the latest notices before planning to use the runway.",
        "F152 UK AIP GEN 3.1 para 3.6.3.6",
    ),
    (
        "For UK Part-NCO VFR beyond the departure vicinity, what must accompany the pilot's study of weather reports and forecasts?",
        "An alternative if weather prevents completion", ["A filed IFR plan for a weather diversion", "A request for an extra aerodrome observation", "A destination alternate on every ATS plan"],
        "NCO.OP.135(b) requires planning a different course of action if weather prevents the intended flight. That might mean turning back or diverting before reaching poor conditions.",
        "F155 NCO.OP.135(b)",
    ),
    ("A UK flight plan is filed 30 hours before take-off. Which detail is required in Item 18 under UK AIP ENR 1.10?",
     "Proposed departure date",
     ["Original filing date", "Original filing time", "Planned arrival date"],
     "The UK AIP requires the flight date in Item 18 when filing for the following day or later. Use DOF/ for the departure date.",
     "F173 UK AIP ENR 1.10 para 1.5.4"),
    (
        "Airborne at 0948 UTC, you climb for 8 minutes then cruise for 27. When should you reach the fix?",
        "1023 UTC", ["1015 UTC", "1025 UTC", "1033 UTC"],
        "Both phases count towards the elapsed time. Add 35 minutes to 0948, carrying the hour to get 1023 UTC.",
        "F181 PHAK 16-11 to 16-12,16-17 to 16-21",
    ),
    # Form 6
    ("In a UK chart square the highest terrain is 1800 ft AMSL and the highest obstacle reaches 2000 ft AMSL. What is the MEF?",
     "2100 ft",
     ["2000 ft", "2300 ft", "1800 ft"],
     "The Skyway Code compares the highest obstacle with the highest terrain plus 300 ft. Here 1800 + 300 = 2100 ft exceeds the obstacle top. Add your own clearance margin when planning.",
     "F138 Skyway p43, UK 1:500,000 legend Maximum Elevation Figures"),
    (
        "The AIP shows an alternate runway open. Which briefing source should you check for a closure announced this morning?",
        "Current aerodrome NOTAM", ["Aerodrome obstacle chart", "AIP declared distances table", "Chart amendment schedule"],
        "A short-notice change such as a runway closure can appear by NOTAM before the AIP changes. Check the intended alternate as well as departure and destination.",
        "F150 UK AIP GEN 3.1 para 3.6.1, Skyway p32",
    ),
    (
        "Which ICAO Item 15 level entry gives a cruising altitude of 4500 ft on QNH?",
        "A045", ["F045", "A450", "F450"],
        "For an altitude in feet, use A followed by three digits giving hundreds of feet. F045 would specify a flight level on standard pressure.",
        "F170 SS20c p6 Item 15",
    ),
    (
        "You depart a UK strip without an ATS unit. Who must ensure the filed plan's actual departure time reaches ATS?",
        "Pilot of the departing aircraft", ["Operator of the departure strip", "Controller at the destination", "Person meeting the flight"],
        "The pilot must ensure that the departure time is passed on so that the flight plan is activated. Filing a planned off-block time does not report the actual departure.",
        "F174 UK AIP ENR 1.10 paras 1.8.2 and 2.6.1",
    ),
    (
        "Weather forces a diversion onto a new track. What should you recalculate before revising ETA and fuel use?",
        "Heading and groundspeed for the new leg", ["Heading and groundspeed for the old leg", "Heading for the new leg and original groundspeed", "Original heading and groundspeed for the new leg"],
        "A change of track changes the wind components. Use the wind on the diversion route to calculate a fresh heading and groundspeed, then use the new time for the fuel estimate.",
        "F185 PHAK 16-35 Flight diversion, Skyway p55",
    ),
    # Form 7
    ("A pilot holds the planned indicated altitude beneath controlled airspace using a setting below local QNH. What is the effect?",
     "Altimeter reads low, leaving less clearance above",
     ["Altimeter reads high, leaving less clearance above", "Altimeter reads low, leaving more clearance above", "Altimeter reads high, leaving more clearance above"],
     "The lower setting makes indicated altitude lower than on local QNH. Holding the planned indication puts the aeroplane higher than intended and closer to the airspace base.",
     "F141 Skyway p45 Plan to avoid infringements"),
    (
        "Which Met Office product gives UK low-level spot winds for calculating the cruise heading in a navigation log?",
        "Metform 214", ["Metform 215", "Aerodrome TAF", "Aerodrome METAR"],
        "Metform 214 provides UK spot wind forecasts for heading and groundspeed calculations. Metform 215 describes forecast weather from the surface to 10000 ft.",
        "F161 UK AIP GEN 3.5 paras 4.3.1 and 4.3.3, GetMet v6 pp11,15",
    ),
    (
        "You want your UK VFR destination notified through the ATS system. Which filing is needed?",
        "Submit a full flight plan", ["File an abbreviated plan by radio", "File an abbreviated plan by phone", "Request a zone crossing clearance"],
        "The UK AIP requires a full plan for this notification. An abbreviated plan covers a portion such as a controlled airspace crossing and leaves the destination uninformed.",
        "F166 UK AIP ENR 1.10 paras 1.4.1 and 1.4.3",
    ),
    (
        "A passenger stays behind after a UK VFR flight plan is filed. How does SERA treat the incorrect departure headcount?",
        "Significant change to report promptly to ATS", ["Minor change to record after landing", "Significant change only on controlled routes", "Minor change unless crew numbers differ"],
        "The total on board includes crew and passengers. A wrong departure count is a significant change under SERA.4015 and must be reported to the appropriate ATS unit as soon as practicable.",
        "F176 SERA.4015(a),(b), SS20c p7 Item 19",
    ),
    (
        "True heading is 006 degrees and variation is 8 degrees east. Which magnetic heading should you log?",
        "358 degrees", ["014 degrees", "002 degrees", "354 degrees"],
        "Subtract easterly variation from true heading. Six minus eight gives minus two degrees, which is 358 degrees measured clockwise from north.",
        "F178 PHAK 16-7 to 16-10",
    ),
    # Form 8
    ("A VFR moving map opens a route saved last season. What should the pilot check before relying on the displayed airspace?",
     "Currency of software and chart data",
     ["Accuracy of the saved cruise speed", "Accuracy of the receiver's position fix", "Currency of the aircraft equipment list"],
     "A working position fix can appear on an old chart. Check for updates and review the route against current information because airspace boundaries may have changed.",
     "F187 Skyway p30, SSL29 p9, ORS9 0053 pp104-105"),
    (
        "A departure strip has no ICAO indicator. Which pre-flight entries identify it in Items 13 and 18?",
        "ZZZZ in 13, DEP/ details in 18", ["ZZZZ in 13, DEST/ details in 18", "AFIL in 13, DEP/ details in 18", "AFIL in 13, DEST/ details in 18"],
        "Use ZZZZ for a departure site without an ICAO indicator. Enter its name or position after DEP/ in Item 18 so the site can be identified.",
        "F168 SS20c pp6-7 Items 13 and 18",
    ),
    ("Under UK SERA, what replaces estimated off-block time when submitting a flight plan while airborne?",
     "Time over the first point of the submitted route",
     ["Actual time of take-off from the departure strip", "Time the pilot first called the ATS unit", "Estimated arrival time at the destination"],
     "An airborne plan can cover just part of the route. SERA.4005(b) uses the time over the first point of that part in place of the estimated off-block time.",
     "F172 SERA.4005(b)"),
    (
        "Time permits a planned diversion. Which starting point gives the clearest basis for timing the new leg?",
        "A distinctive landmark at the turn", ["The planned fix beyond the turn", "The next forecast wind grid point", "The previous leg's estimated midpoint"],
        "A recognisable feature gives a reliable departure position for the diversion. Note the time when established on the new course so that later estimates use the revised leg.",
        "F184 PHAK 16-34 to 16-35 Flight diversion",
    ),
    (
        "At a steady 96 kt groundspeed, how far have you flown since a fix 14 minutes ago?",
        "22.4 NM", ["19.2 NM", "24.0 NM", "26.4 NM"],
        "At 96 kt the aeroplane covers 1.6 NM per minute. In 14 minutes it covers 14 x 1.6 = 22.4 NM over the ground.",
        "F186 PHAK 16-11 to 16-12",
    ),
]

CHECKS = [
    (1460-380,1080),  # PLN-001
    (18*100+460,2260),  # PLN-003
    (54/108*60,30),  # PLN-005
    ((divmod(95,60),divmod(155,60)),((1,35),(2,35))),  # PLN-009
    (83-7,76),  # PLN-010
    (3200-200,3000),  # PLN-011
    (7.6*500000/100000,38),  # PLN-016
    (36/(24/60),90),  # PLN-020
    (divmod(9*60+48+8+27,60),(10,23)),  # PLN-025
    (max(1800+300,2000),2100),  # PLN-026
    (4500/100,45),  # PLN-028
    ((6-8)%360,358),  # PLN-035
    (96*14/60,22.4),  # PLN-040
]
