"""Original UK PPL(A) flight planning and performance exercises."""

Q = [
    # Form 1
    (
        "Two club aeroplanes of one model have different avionics. Which basic empty figures should you use?",
        "Current schedule for the booked aircraft", ["Handbook example for the standard model", "Latest figures from the other aircraft", "Factory schedule before the avionics refit"],
        "Fitted equipment affects both mass and balance. Start with the booked airframe's records, including the changes made since weighing.",
        "F001 SS09 pp3,8,10 and NCO.POL.105(a)",
    ),
    (
        "A 24 kg case sits 1.75 m aft of datum. What moment does it add?",
        "42 kg m", ["36 kg m", "48 kg m", "32 kg m"],
        "Multiply the case mass by its arm. The moment is 24 x 1.75 = 42 kg m.",
        "F017 SS09 pp6,8",
    ),
    (
        "A pilot moves baggage aft within limits. How does a conventional aeroplane respond to a small pitch disturbance?",
        "Weaker tendency to return to the original pitch", ["Stronger tendency to return to the original pitch", "Same restoring moment at all loadings", "Reversed response to elevator input"],
        "Moving the CG aft reduces longitudinal static stability. For the same small disturbance the restoring moment is weaker.",
        "F032 SS09 pp6-7, PHAK 10-3",
    ),
    (
        "Including empty mass, the totals are 960 kg and 2208 kg m. Where is the CG?",
        "2.30 m from datum", ["2.15 m from datum", "2.45 m from datum", "2.60 m from datum"],
        "Divide total moment by total mass. The arm is 2208 divided by 960, or 2.30 m from the reference datum.",
        "F019 SS09 p8, Skyway p48",
    ),
    ("A 35 kg bay holds 13 kg. The aircraft has 28 kg capacity left. If CG stays within limits, what is the maximum extra bay load?",
     "22 kg",
     ["28 kg", "15 kg", "35 kg"],
     "The bay can take another 35 minus 13, or 22 kg. The overall mass limit would allow more, but the bay limit still applies.",
     "F006 SS09 p4 Weighing the load"),
    # Form 2
    (
        "An aeroplane weighs 1086 kg at the ramp and burns 7 kg before departure. What is its take-off mass?",
        "1079 kg", ["1093 kg", "1086 kg", "1072 kg"],
        "Take-off mass applies at the start of the take-off run. Subtract the 7 kg already used for starting, taxi and checks from 1086 kg.",
        "F008 Air Ops I (116), PHAK 10-5 Maximum ramp weight",
    ),
    (
        "Departure and landing CGs pass. Two tanks feed in sequence. Which extra check addresses a possible Part-NCO balance breach?",
        "Trace the CG through the tank change", ["Average the two endpoint moments", "Repeat the departure plot with full tanks", "Plot the midpoint of the endpoint CGs"],
        "Balance limits apply throughout the flight. A switch from a forward tank to an aft tank can reverse the direction of CG travel before landing.",
        "F025 NCO.POL.100(a), SS09 pp7-8",
    ),
    (
        "At equal mass, what can raise stall speed with a very forward CG on a conventional aeroplane?",
        "More tail downforce and more wing lift required", ["Less tail downforce and more wing lift required", "More tail downforce and less wing lift required", "Less tail downforce and less wing lift required"],
        "A forward CG requires more downward tail force to hold the nose up. The wing must support that extra force as well as the weight, so it reaches maximum lift coefficient at a higher speed.",
        "F034 SS09 pp6-7",
    ),
    (
        "A 16 kg bag moves from arm 1.4 m to 2.9 m. How does total moment change?",
        "Increases by 24 kg m", ["Decreases by 24 kg m", "Increases by 46.4 kg m", "Decreases by 46.4 kg m"],
        "The arm grows by 2.9 minus 1.4, or 1.5 m. Multiplying by 16 kg gives an increase of 24 kg m. The new bag moment alone is 46.4 kg m.",
        "F021 PHAK 10-10 to 10-11 Shifting weight",
    ),
    (
        "Take-off limits are 1180 kg structurally and 1060 kg for the runway. What margin remains at 1040 kg?",
        "20 kg", ["120 kg", "140 kg", "100 kg"],
        "Both limits apply. The runway restricts take-off to 1060 kg, leaving 1060 minus 1040 = 20 kg of mass margin.",
        "F011 SS09 pp5,13-15 and NCO.POL.110",
    ),
    # Form 3
    (
        "Empty mass includes oil and unusable fuel. What goes on the loading sheet's fuel line?",
        "All usable fuel carried for the flight", ["Total contents of the fuel tanks", "Fuel for the planned trip alone", "Usable fuel less the final reserve"],
        "Count all usable fuel carried, including reserves. Adding total fuel would count the unusable portion twice.",
        "F002 SS09 pp3,8",
    ),
    (
        "A manual limits wing tank imbalance to 12 litres. With 76 litres aboard, which split reaches that limit?",
        "44 litres left and 32 right", ["43 litres left and 33 right", "45 litres left and 31 right", "42 litres left and 34 right"],
        "Compare the two quantities directly. The difference between 44 and 32 litres is 12 litres, even though each quantity is only 6 litres from an even split.",
        "F029 SS09 p7 During the flight",
    ),
    ("What does CAA Safety Sense 09 warn about spin behaviour with the CG beyond its aft limit?",
     "Recovery can be delayed or impossible",
     ["Recovery requires less control travel", "Recovery follows a shorter rotation", "Recovery requires extra engine power"],
     "Beyond the aft limit the spin behaviour is uncertain. Normal recovery inputs may take longer to work or fail to stop the spin.",
     "F038 SS09 p7 Exceeding CG limits"),
    (
        "A loading sheet divides moments in kg cm by 100. What raw moment gives an index of 46.2?",
        "4620 kg cm", ["462 kg cm", "46.2 kg cm", "0.462 kg cm"],
        "The sheet scales each moment down for plotting. Multiply 46.2 by the index divisor of 100 before combining it with unscaled moments.",
        "F020 PHAK 10-5 Moment index",
    ),
    (
        "Landing mass limit is 990 kg. Burning 43 kg in flight, what take-off mass reaches that limit exactly?",
        "1033 kg", ["947 kg", "990 kg", "1076 kg"],
        "With no other load changes, take-off mass may exceed the landing limit by the airborne fuel burn. Add 43 kg to 990 kg, then check the separate take-off limits.",
        "F010 SS09 p8, PHAK 10-2,10-5, NCO.POL.100(a)",
    ),
    # Form 4
    (
        "Estimates suggest a possible overload. How does CAA Safety Sense 09 advise checking passenger and baggage masses?",
        "Weigh the passengers and their bags", ["Apply the standard adult and bag masses", "Round passenger estimates upwards", "Use declared weights plus a margin"],
        "Actual weights let the pilot check the limit when estimates could hide an overload. A standard allowance can miss a heavy passenger or bag.",
        "F005 SS09 p4 Weighing the load",
    ),
    (
        "Aft arms are positive. A 12 kg battery sits 0.4 m forward of datum. What moment does it contribute?",
        "Minus 4.8 kg m", ["Plus 4.8 kg m", "Minus 30 kg m", "Plus 30 kg m"],
        "Forward of datum the signed arm is minus 0.4 m. Multiply by the 12 kg mass to get minus 4.8 kg m.",
        "F016 PHAK 10-4,10-10",
    ),
    (
        "On level ground, which load rises as the CG moves forward in a stationary tricycle-gear aeroplane at constant mass?",
        "Load supported by the nosewheel", ["Combined main wheel load", "Total load on the landing gear", "Load carried by the tailplane"],
        "Moving the balance point nearer the nosewheel shifts a larger share of the weight onto it. The total weight supported by the wheels stays the same.",
        "F036 SS09 p7 Exceeding CG limits",
    ),
    ("A loading graph gives a 68 kg passenger 54 moment units in front and 96 in the rear. One sits in each row. What do they add?",
     "150 units",
     ["108 units", "192 units", "42 units"],
     "Use the 68 kg point on each seat line. The front and rear positions contribute different moments, so add 54 and 96 to get 150.",
     "F026 PHAK 10-7 to 10-9 Graph method, SS09 p8"),
    (
        "Usable fuel lies between 51 and 57 litres. Which loading and endurance figures does CAA Safety Sense 09 recommend?",
        "57 litres for loading, 51 for endurance", ["51 litres for loading, 57 for endurance", "57 litres for loading, 57 for endurance", "51 litres for loading, 51 for endurance"],
        "Use the upper estimate when checking maximum mass and the lower estimate when planning fuel. This accounts for both possible overload and a shorter time in the air.",
        "F013 SS09 p4 Fuel",
    ),
    # Form 5
    (
        "Basic empty mass with full oil is 728 kg. At 1120 kg maximum mass, what useful load is available?",
        "392 kg", ["372 kg", "412 kg", "428 kg"],
        "Subtract the empty mass from the maximum mass. The remaining 392 kg covers people, baggage and usable fuel together.",
        "F007 SS09 pp3-4, PHAK 10-5 Useful load",
    ),
    (
        "The aft limit falls linearly from 1.42 m at 900 kg to 1.34 m at 1100 kg. What applies at 950 kg?",
        "1.40 m", ["1.36 m", "1.38 m", "1.42 m"],
        "At 950 kg the aeroplane is a quarter of the way through the mass interval. Reduce the 1.42 m limit by a quarter of 0.08 m, giving 1.40 m.",
        "F027 SS09 p9, PHAK 10-3,10-8",
    ),
    (
        "Full aft stick fails to raise the nose enough in the flare. Which loading error could explain this?",
        "CG beyond the forward limit", ["CG beyond the aft limit", "Excess fuel in the left wing", "Excess fuel in the right wing"],
        "A very forward CG produces a large nose-down moment. Even full nose-up elevator may give too little opposing moment at flare speed.",
        "F033 SS09 p7 Exceeding CG limits",
    ),
    (
        "An 800 kg aeroplane balances at 2.1 m. Add 40 kg at 4.2 m. Where is the new CG?",
        "2.20 m", ["2.10 m", "2.31 m", "2.00 m"],
        "The original moment is 1680 kg m and the bag adds 168 kg m. Divide 1848 kg m by the new mass of 840 kg to get 2.20 m.",
        "F023 PHAK 10-10 to 10-11 Weight addition or removal",
    ),
    (
        "What mass should you enter to the nearest pound for 36 kg of baggage at 2.205 lb/kg?",
        "79 lb", ["16 lb", "72 lb", "82 lb"],
        "Multiply 36 by 2.205 to obtain 79.38 lb. Dividing by the conversion factor would convert pounds to kilograms.",
        "F014 SS09 p21 Unit conversions",
    ),
    # Form 6
    ("After a refit, the change in mass and balance cannot be established accurately. What does UK Part-NCO require?",
     "Reweigh the modified aircraft",
     ["Apply the kit's nominal mass", "Estimate the shift from drawings", "Adopt the type's latest standard CG"],
     "If the effect of a modification cannot be established accurately, NCO.POL.105 requires reweighing. The kit mass alone cannot establish the new balance.",
     "F004 NCO.POL.105(a), SS09 p3"),
    ("A loading diagram shows a vertical line ahead of the spinner. Where does a passenger's arm start?",
     "At the manufacturer's reference datum",
     ["At the centre of the main wheel axle", "At the empty aircraft's balance point", "At the wing root's leading edge"],
     "The arm runs horizontally from the specified datum to the passenger's centre of gravity. The datum can lie outside the airframe.",
     "F015 SS09 p6 Moment arm, PHAK 10-4"),
    (
        "Why can moving the CG well forward increase cruise fuel use in a conventional aeroplane at constant speed and mass?",
        "More induced drag from extra wing lift", ["Less induced drag from extra wing lift", "More induced drag from reduced wing lift", "Less induced drag from reduced wing lift"],
        "The tail normally pushes down harder to balance the forward load. The wing has to produce extra lift, increasing induced drag and the power needed in level flight.",
        "F035 SS09 p7 Exceeding CG limits",
    ),
    (
        "Fuel occupies two tanks, one forward and one aft of the CG. How does burning each alone shift the CG?",
        "Forward tank moves it aft, aft tank moves it forward", ["Forward tank moves it forward, aft tank moves it aft", "Either tank moves it forward when used alone", "Either tank moves it aft when used alone"],
        "The CG moves away from the station losing mass. Using the front tank removes weight ahead of the balance point, while using the rear tank removes weight behind it.",
        "F024 SS09 pp7-8, PHAK 10-11",
    ),
    ("The longitudinal loading plot passes. Which entry could explain a persistent lateral imbalance?",
     "Unequal fuel loads in the wing tanks",
     ["Equal fuel loads in identical wing tanks", "Moving a bag aft along the centreline", "Adding a bag on the centreline"],
     "A longitudinal plot checks balance fore and aft. Unequal fuel masses either side of the centreline can still make one wing heavy.",
     "F041 SS09 p7, PHAK 10-2 to 10-3"),
    # Form 7
    (
        "At 1025 kg ramp mass, 100 kg is usable fuel. What margin remains below a 940 kg zero-fuel limit?",
        "15 kg", ["85 kg", "25 kg", "75 kg"],
        "Subtract usable fuel to find the loaded zero-fuel mass of 925 kg. This is 15 kg below the stated limit.",
        "F009 PHAK 10-5,10-10 Maximum zero fuel weight",
    ),
    (
        "About the loaded CG, forward loads produce 624 kg m nose-down. What balancing moment must the aft loads provide?",
        "624 kg m nose-up", ["624 kg m nose-down", "312 kg m nose-up", "312 kg m nose-down"],
        "At the balance point the signed moments cancel. The aft loads must give an equal moment in the opposite direction.",
        "F018 SS09 p6, PHAK 10-5 to 10-6 Principles of weight and balance",
    ),
    (
        "Wing lift acts behind the CG on a conventional aeroplane. Which tail force balances the resulting moment?",
        "Downward force giving a nose-up moment", ["Upward force giving a nose-down moment", "Downward force giving a nose-down moment", "Upward force giving a nose-up moment"],
        "Lift behind the CG tends to lower the nose. A downward force on the tail acts behind the CG and raises the nose.",
        "F031 SS09 p6 CG limits",
    ),
    (
        "In a 900 kg aeroplane, 30 kg moves 1.8 m aft. How far does the CG shift?",
        "6 cm aft", ["3 cm aft", "9 cm aft", "18 cm aft"],
        "The moved load is one thirtieth of the total mass. The CG moves one thirtieth of 1.8 m, or 0.06 m aft.",
        "F022 PHAK 10-11 Shifting weight",
    ),
    ("Why might a pilot overstress a tail-heavy aeroplane during a pull-up?",
     "Small stick forces produce high loads",
     ["Large stick forces mask the normal buffet", "Reduced bank angles increase the load factor", "Reduced pitch response prolongs a pull-up"],
     "An aft CG can reduce the pull needed to produce a given load factor. A familiar pull can then put a larger load on the structure than intended.",
     "F039 PHAK 10-3 Stability"),
    # Form 8
    (
        "How much does 85 litres of AVGAS add at the assumed density of 0.72 kg/L?",
        "61.2 kg", ["68.0 kg", "72.5 kg", "59.5 kg"],
        "Multiply the fuel volume by its mass per litre. At the stated density, 85 x 0.72 = 61.2 kg.",
        "F012 SS09 pp4,8,21",
    ),
    ("A manoeuvre requires 750 kg or less and CG between 82 and 88 cm. Which loading qualifies for this utility envelope?",
     "745 kg at 87 cm",
     ["755 kg at 87 cm", "745 kg at 89 cm", "755 kg at 89 cm"],
     "Both limits must hold together. At 745 kg the mass is low enough, and 87 cm is within the permitted range for this manoeuvre.",
     "F028 SS09 p9 W and B calculation"),
    ("At low speed and high power, what tendency can an excessively aft CG produce?",
     "An unexpected pitch-up",
     ["An unexpected pitch-down", "A stiffening of the pitch controls", "A loss of rudder travel"],
     "At low speed and high power a tail-heavy aeroplane may pitch up unexpectedly. Less pitch stability makes this especially hazardous near the ground.",
     "F037 SS09 p7 Exceeding CG limits"),
    (
        "A baggage arm is 45 inches. What is its length in centimetres using 2.54 cm per inch?",
        "114.3 cm", ["104.5 cm", "112.5 cm", "116.8 cm"],
        "Each inch adds 2.54 cm. Multiplying 45 by 2.54 gives 114.3 cm for use with the other metric arms.",
        "F030 SS09 p21 Unit conversions",
    ),
    (
        "A pilot loads beyond the maximum mass while keeping the CG central. What happens to the structural margin?",
        "It falls despite the central CG", ["It grows as wing loading rises", "It stays constant for a central CG", "It grows as the moment arm falls"],
        "Excess mass reduces the margin against structural overload. Keeping the balance point central cannot restore the strength margin or validate performance data above the approved mass.",
        "F040 SS09 p5 Effects of overloading",
    ),
]

CHECKS = [
    (24*1.75,42),  # MAS-002
    (2208/960,2.30),  # MAS-004
    (min(28,35-13),22),  # MAS-005
    (1086-7,1079),  # MAS-006
    (16*(2.9-1.4),24),  # MAS-009
    (min(1180,1060)-1040,20),  # MAS-010
    ((76+12)/2,44),  # MAS-012
    (46.2*100,4620),  # MAS-014
    (990+43,1033),  # MAS-015
    (round(12*(-0.4),1),-4.8),  # MAS-017
    (68*2,136),  # MAS-019
    (1120-728,392),  # MAS-021
    (round(1.42+(950-900)*(1.34-1.42)/(1100-900),2),1.40),  # MAS-022
    ((800*2.1+40*4.2)/(800+40),2.20),  # MAS-024
    (round(36*2.205),79),  # MAS-025
    (940-(1025-100),15),  # MAS-031
    (624-624,0),  # MAS-032
    (30*1.8/900*100,6),  # MAS-034
    (round(85*.72,1),61.2),  # MAS-036
    (45*2.54,114.3),  # MAS-039
]
