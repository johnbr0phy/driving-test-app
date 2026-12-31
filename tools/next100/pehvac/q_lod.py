Q = [
    ("A 3-inch panel has conductivity 0.025 Btu/(h·ft·°F). Its faces differ by 48°F. What steady heat flux crosses it?", "4.8 Btu/(h·ft²)", ["0.4 Btu/(h·ft²)", "1.2 Btu/(h·ft²)", "9.6 Btu/(h·ft²)"], "Convert 3 inches to 0.25 ft. Conductivity times the temperature drop divided by thickness gives 0.025 × 48 / 0.25 = 4.8 Btu/(h·ft²).", "F001 MIT 16.3.1, plane slab heat flux"),
    ("Why can a room's cooling load remain high after the sun stops striking the floor?", "Heat stored in surfaces enters the air", ["Convective gains first pass into walls", "Window conductance rises after sunset", "Air temperature sets the solar gain"], "The floor absorbs radiant energy and releases some later by convection. A direct convective gain enters the air balance as it occurs.", "F009 EP103 lines 3-5, Sources and Types of Gains"),
    ("What sensible heat loss does 350 cfm of standard air infiltration cause at 70°F indoors and 14°F outdoors?", "21,168 Btu/h", ["17,640 Btu/h", "26,460 Btu/h", "31,752 Btu/h"], "Use the 56°F difference. For standard air the factor is 60 × 0.075 × 0.24 = 1.08, giving 1.08 × 350 × 56 = 21,168 Btu/h.", "F013 EPZ lines 5-18, DOE Fan Appendix A standard air density, PSY 875-890"),
    ("At 10 a.m., east and west zones gain 64,800 and 32,400 Btu/h sensibly. At 4 p.m., they gain 43,200 and 75,600. One variable-volume fan supplies both zones with 55°F air for 75°F rooms, but 10% of fan flow leaks outside. With 1.08 Btu/(h·cfm·°F), what peak fan flow is needed?",
     "6,111 cfm",
     ["5,000 cfm", "5,500 cfm", "7,222 cfm"],
     "The simultaneous gains are 97,200 Btu/h in the morning and 118,800 Btu/h in the afternoon, so the afternoon governs. The rooms need 118,800 / (1.08 × 20) = 5,500 cfm. Only 90% of fan flow arrives, so the fan must move 6,111 cfm. Adding the separate zone peaks gives an oversized 7,222 cfm.",
     "F015 EP60 lines 116-135, 226-234 and 272-282 and F062 DOE Fan, System Leaks"),
    ("Glass receives 14 Btu/(h·ft²) by convection from 72°F air. At h = 2 Btu/(h·ft²·°F), how warm is the glass?", "65°F", ["58°F", "79°F", "44°F"], "The air film accounts for 14 / 2 = 7°F. Heat flows toward the glass, so the surface is cooler than the room.", "F006 MIT 17.2, wall temperature following eq. 17.21"),
    ("Studs cover 20% of a wall at R-4. Cavities cover the rest at R-16. What is the effective R-value?", "R-10.0", ["R-13.6", "R-6.4", "R-8.0"], "Average conductance over the two parallel paths. The result is 0.20 / 4 + 0.80 / 16 = 0.10, so the effective resistance is 10. Averaging the R-values gives 13.6.", "F003 MIT 16.4 eq. 16.23 and figure 16.7"),
    ("In a ductless ceiling return system, 35% of lighting heat enters the plenum directly. Where is that portion accounted for?",
     "Return air before the coil",
     ["Space air at the fixtures", "Room surfaces as radiation", "Supply air after the coil"],
     "The captured part warms the return stream on its way to the coil. Including it again in the room balance would count it twice.",
     "F011 EP103 lines 7-38, Heat Gain from Lights"),
    ("At normal incidence, 120 ft² of glass receives 180 Btu/(h·ft²). What solar gain follows from an SHGC of 0.35?", "7,560 Btu/h", ["14,040 Btu/h", "21,600 Btu/h", "8,400 Btu/h"], "The incident power is 120 × 180 = 21,600 Btu/h. The solar heat gain coefficient includes transmitted energy and the inward share of absorbed energy, giving 7,560 Btu/h.", "F007 EPWIN lines 137-155, simple glazing"),
    ("With stack effect alone, moving an opening changes its neutral-plane distance from 4 to 9 ft. How does flow change?", "It rises by 50%", ["It rises by 125%", "It drops by 33%", "It drops by 56%"], "For an unchanged opening and temperature difference, flow scales with the square root of the height difference. The ratio is √(9 / 4) = 1.5.", "F018 EP9 lines 153-171, stack ventilation"),
    ("A shop is held at 70°F when it is 5°F outside. Its 2,200 ft² exposed wall includes 300 ft² of glass. U-factors are 0.08 for wall and 0.45 Btu/(h·ft²·°F) for glass. Infiltration is 200 cfm at 1.08 Btu/(h·cfm·°F), and lights release 3 kW. With the lights on, what heater output holds 70°F?",
     "22,459 Btu/h",
     ["24,019 Btu/h", "8,419 Btu/h", "32,695 Btu/h"],
     "The net wall is 1,900 ft², so wall and glass conduct 152 + 135 = 287 Btu/(h·°F). Infiltration adds 216, giving 503 × 65 = 32,695 Btu/h lost. Lights return 3 × 3,412 = 10,236 Btu/h, leaving 22,459 Btu/h. Using the gross wall area counts the window area twice.",
     "F012 EPZ lines 3-20, zone air heat balance and F005 MIT 16.4, parallel paths"),
    ("A wall core is R-9. Film coefficients are 2 and 4 Btu/(h·ft²·°F). What is the overall U-factor?", "0.103 Btu/(h·ft²·°F)", ["0.111 Btu/(h·ft²·°F)", "0.067 Btu/(h·ft²·°F)", "0.121 Btu/(h·ft²·°F)"], "Add the film resistances 1/2 and 1/4 to 9, then invert 9.75. Adding the coefficients directly would give a resistance of 15.", "F002 MIT 16.4 eq. 16.22 and 17.2 eq. 17.21"),
    ("Two windows have equal rated SHGC under identical test conditions. Which data describe differences away from normal incidence?",
     "Transmittance and absorptance by angle",
     ["Winter conductance at zero irradiance", "Visible transmittance at normal incidence", "Interior film resistance in still air"],
     "The normal-incidence rating does not specify how each glazing responds at other angles. A visible-light rating covers only part of the solar spectrum.",
     "F008 EPWIN lines 153-155"),
    ("Infiltration replaces 2,400 dry lb/h at equal dry bulbs. Outdoor and indoor humidity ratios are 0.013 and 0.009. What moisture load results?",
     "9.6 lb/h added",
     ["21.6 lb/h added", "9.6 lb/h removed", "21.6 lb/h removed"],
     "Each pound of infiltrating dry air brings 0.004 lb more moisture than the room air it replaces. Multiplying by 2,400 gives a gain of 9.6 lb/h despite equal dry bulbs.",
     "F014 EPW lines 3-9, zone moisture balance"),
    ("An 80°F part cools toward 40°F with a 12-minute time constant. What temperature follows 24 minutes of lumped cooling?", "45.4°F", ["54.7°F", "50.0°F", "74.6°F"], "Two time constants leave a fraction e^(-2) of the initial 40°F difference. Adding 40 × 0.135 to the air temperature gives about 45.4°F.", "F019 MIT 18.3, transient heat transfer"),
    ("A 75°F office gains 28,000 Btu/h sensibly, excluding 120 cfm of infiltration at 95°F. Dedicated outdoor air enters at 300 cfm and 52°F. Chilled beams take the rest, warming water by 5°F. With 1.08 Btu/(h·cfm·°F) for air and 500 Btu/(h·gpm·°F) for water, what beam flow is needed?",
     "9.3 gpm",
     ["8.2 gpm", "12.2 gpm", "15.2 gpm"],
     "Infiltration adds 1.08 × 120 × 20 = 2,592 Btu/h. Dedicated air removes 1.08 × 300 × 23 = 7,452 Btu/h. The beams must take 28,000 + 2,592 − 7,452 = 23,140 Btu/h, which needs 9.3 gpm at a 5°F rise. Leaving out infiltration gives 8.2 gpm.",
     "F016 EP61 lines 116-133, ColdSupplyAir, F013 EPZ lines 5-18 and F145 EP120 lines 1042-1046"),
    ("A 1,000 ft² facade includes 200 ft² glazing. With wall U of 0.05 and glazing U of 0.40, what UA results?", "120 Btu/(h·°F)", ["130 Btu/(h·°F)", "90 Btu/(h·°F)", "360 Btu/(h·°F)"], "Only 800 ft² is opaque wall. The two paths give 800 × 0.05 + 200 × 0.40 = 120 Btu/(h·°F). Using the gross wall area counts the opening twice.", "F005 MIT 16.4, parallel paths, and EPWIN lines 137-155"),
    ("Between 70°F indoors and 10°F outdoors, what steady temperature occurs one-quarter through the wall resistance from indoors?", "55°F", ["25°F", "40°F", "15°F"], "From the warm side, one quarter of the resistance accounts for 15°F of the 60°F drop. Subtract that drop from 70°F.", "F004 MIT 16.4, figure 16.9"),
    ("An auditorium seats 200, but 160 people are present at the peak. Each releases 245 Btu/h sensible and 205 latent. Ventilation stays at 15 cfm for every seat. Humidity ratios are 0.0145 outdoors and 0.0095 indoors. With 4,840 Btu/h per cfm per unit humidity ratio, what latent load reaches the coil?",
     "105,400 Btu/h",
     ["90,880 Btu/h", "113,600 Btu/h", "144,600 Btu/h"],
     "The 160 people release 160 × 205 = 32,800 Btu/h of latent heat. Ventilation remains 200 × 15 = 3,000 cfm, adding 4,840 × 3,000 × 0.0050 = 72,600 Btu/h. The coil sees 105,400 Btu/h. Scaling ventilation down with attendance gives 90,880 Btu/h.",
     "F010 EP103 lines 83-114, Heat Gain from People and F014 EPW lines 3-9, zone moisture balance"),
    ("Wind speed rises 50% while effective opening area falls 20%. With wind alone and unchanged orientation, how does airflow change?", "It increases by 20%", ["It increases by 30%", "It decreases by 20%", "It decreases by 47%"], "Opening flow scales with area times speed. The new flow is 0.80 × 1.50 = 1.20 times the old flow. Adding percentage changes overstates the increase.", "F017 EP9 lines 127-145, wind-driven ventilation"),
    ("A coil cools 85°F mixed air to 55°F. Rooms return 75°F air. At equal heat capacity rates, how do sensible loads compare?", "Coil load is 50% higher", ["Coil load is 33% higher", "Room load is 50% higher", "Room load is 33% higher"], "The coil cools through 30°F while the room air rises 20°F. The coil-to-room ratio is 30 / 20 = 1.5, using the room duty as the comparison base.", "F021 EP60 lines 116-135, SysSensCoolCap"),
]

CHECKS = [
    (round(.025*48/.25,1), 4.8),  # F001
    (round(1.08*350*56), 21168),  # F013
    (72-14/2, 65),  # F006
    (round(1/(.2/4+.8/16),1), 10.0),  # F003
    (round(120*180*.35), 7560),  # F007
    (round(((9/4)**.5-1)*100), 50),  # F018
    (round(1/(9+.5+.25),3), 0.103),  # F002
    (round(2400*(.013-.009),1), 9.6),  # F014
    (round(40+40*2.718281828**(-24/12),1), 45.4),  # F019
    (800*.05+200*.4, 120),  # F005
    (70-.25*(70-10), 55),  # F004
    (round((.8*1.5-1)*100), 20),  # F017
    (round(((85-55)/(75-55)-1)*100), 50),  # F021
    (round(max(64800+32400,43200+75600)/(1.08*(75-55))/.9), 6111),  # LOD-004 F015
    (round((1900*.08+300*.45+1.08*200)*(70-5)-3*3412), 22459),  # LOD-010 F012
    (round((28000+1.08*120*(95-75)-1.08*300*(75-52))/(500*5),1), 9.3),  # LOD-015 F016
    (round(160*205+4840*200*15*(.0145-.0095)), 105400),  # LOD-018 F010
]
