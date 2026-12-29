Q = [
    ("A 32-pound bag sits 15 inches forward of the datum. What moment goes on the loading sheet?", "-480 pound-inches", ["+480 pound-inches", "-47 pound-inches", "+47 pound-inches"], "An arm forward of the datum is negative. Multiply 32 pounds by -15 inches for a moment of -480 pound-inches.", "F097 FAA-H-8083-25C pp. 10-4 to 10-5, Terms and Definitions, and p. 10-10, Computations With a Negative Arm"),
    ("A trainer runs out of nose-up elevator during the flare. Which loading error could explain this?", "CG beyond the forward limit", ["CG beyond the aft limit", "Lateral CG too far right", "Lateral CG too far left"], "With the CG too far forward, full elevator travel may be insufficient to raise the nose for landing.", "F101 FAA-H-8083-25C p. 10-3, Effects of Adverse Balance, Control"),
    ("Which readings can a student enter directly on the FAA density altitude chart?", "Altitude at 29.92 inHg and outside temperature", ["Altitude at local setting and outside temperature", "Altitude at 29.92 inHg and dew point", "Altitude at local setting and dew point"], "An altimeter set to 29.92 inches Hg reads pressure altitude. The chart uses outside air temperature to correct that altitude for nonstandard temperature.", "F105 FAA-H-8083-25C pp. 11-3 to 11-4, Pressure Altitude and Density Altitude, Figs. 11-3 and 11-4"),
    ("At what altitude do best-angle and best-rate climb speeds converge with no excess power remaining?", "Absolute ceiling", ["Service ceiling", "Critical altitude", "Optimum cruise altitude"], "At the absolute ceiling, just one speed permits steady level flight. VX and VY meet there because no power remains for climbing.", "F109 FAA-H-8083-25C p. 11-8, Climb Performance Factors"),
    ("Which sequence of wind changes can a departing airplane encounter while crossing a microburst?", "Headwind, downdraft, tailwind", ["Tailwind, downdraft, headwind", "Headwind, updraft, tailwind", "Tailwind, updraft, headwind"], "An initial headwind can improve performance briefly. The airplane may then enter a downdraft followed by a rapidly increasing tailwind.", "F113 FAA-H-8083-25C p. 12-11, Low-Level Wind Shear, Fig. 12-17"),
    ("Warm, moist air blows across cold, flat coastal ground. Which fog forms as the ground cools this air?",
     "Advection fog",
     ["Radiation fog", "Steam fog", "Upslope fog"],
     "Wind carries warm moist air over a colder surface to form advection fog. The arrival of daylight may leave it in place.",
     "F117 FAA-H-8083-25C p. 12-15, Fog"),
    ("True course is 314°. Wind from the left requires a 7° correction. Which true heading holds course?", "307°", ["321°", "300°", "328°"], "Correct toward the wind. Subtract the 7° left correction from 314° to obtain a true heading of 307°.", "F121 FAA-H-8083-25C p. 16-9, Effect of Wind, and p. 16-16, Wind Triangle or Vector Analysis"),
    ("The VOR needle centers with 052° selected and a TO indication. Which radial is the airplane on?", "232° radial", ["052° radial", "142° radial", "322° radial"], "The centered TO course points toward the station. The radial extends from it in the reciprocal direction, 052° plus 180°, or 232°.", "F125 FAA-H-8083-25C pp. 16-23 to 16-24, Course Deviation Indicator"),

    ("The moment/100 index is 975. Added cargo contributes 7,500 pound-inches, bringing weight to 2,500 pounds. What is the new CG arm?", "42 inches aft of datum", ["39 inches aft of datum", "36 inches aft of datum", "45 inches aft of datum"], "Restore the original moment by multiplying 975 by 100. Add 7,500 for a total of 105,000 pound-inches, then divide by 2,500 pounds to get 42 inches aft of datum.", "F098 FAA-H-8083-25C p. 10-5, Terms and Definitions, Moment Index, and p. 10-7, Computational Method and Graph Method"),
    ("Which combination can a student expect if the CG moves beyond the aft limit?", "Less pitch stability, lighter controls", ["More pitch stability, lighter controls", "More pitch stability, heavier controls", "Less pitch stability, heavier controls"], "An excessively aft CG reduces longitudinal stability and can make control forces unusually light. Stall behavior may also become more violent.", "F102 FAA-H-8083-25C p. 10-3, Effects of Adverse Balance, Stability and Control"),
    ("With pressure and temperature unchanged, what effect does rising humidity have on takeoff conditions?", "Lower air density, higher density altitude", ["Higher air density, lower density altitude", "Lower air density, lower density altitude", "Higher air density, higher density altitude"], "Increasing water vapor reduces air density under these conditions. That raises density altitude even though the pressure and temperature readings have stayed the same.", "F106 FAA-H-8083-25C p. 11-5, Effects of Humidity (Moisture) on Density"),
    ("What reaches its minimum at the upper speed boundary of reversed command in level flight?", "Power required", ["Power available", "Total aerodynamic drag", "Drag from producing lift"], "On the low-speed side of the minimum-power point, a slower steady speed requires more power. This is the region of reversed command.", "F110 FAA-H-8083-25C pp. 11-11 to 11-12, Region of Reversed Command, Fig. 11-14"),
    ("An unsaturated parcel starts at 15°C and rises 3,000 feet adiabatically without saturating. About how warm is it now?", "6°C", ["9°C", "12°C", "3°C"], "The dry adiabatic cooling rate is about 3°C per 1,000 feet. The parcel cools by 9°C, from 15°C to about 6°C.", "F114 FAA-H-8083-25C pp. 12-12 to 12-13, Atmospheric Stability"),
    ("A cold, dry air mass crosses warm lake water. Which fog can bring low-level turbulence and icing?", "Steam fog", ["Advection fog", "Ice fog", "Radiation fog"], "Cold dry air flowing over warm water favors steam fog. Both turbulence and icing can accompany it near the surface.", "F118 FAA-H-8083-25C p. 12-15, Fog"),
    ("A pilot plans a true heading of 276° with 11° west variation. What magnetic heading results?", "287°", ["265°", "281°", "271°"], "Add west variation to true heading. Adding 11° to 276° gives a magnetic heading of 287°.", "F122 FAA-H-8083-25C pp. 16-7 to 16-8, Variation, and p. 16-16, Wind Triangle or Vector Analysis"),
    ("A pilot tracks inbound with TO showing and continues straight beyond the VOR. How should normal sensing be maintained?",
     "Leave OBS set, flag changes to FROM",
     ["Reverse OBS, flag changes to FROM", "Reverse OBS, flag stays on TO", "Leave OBS set, flag stays on TO"],
     "To continue on the reciprocal of the inbound radial, keep the course selector where it is. The TO indication changes to FROM as the airplane passes the station.",
     "F126 FAA-H-8083-25C p. 16-26, Tracking With VOR"),

    ("An 80-pound bag moves 36 inches aft inside a 2,400-pound airplane. How far does the CG shift?", "1.2 inches aft", ["1.2 inches forward", "0.6 inch aft", "0.6 inch forward"], "Moving a load leaves total weight unchanged. Multiply 80 by 36 and divide by 2,400 to get 1.2 inches in the direction of the move.", "F099 FAA-H-8083-25C pp. 10-10 to 10-11, Weight Shifting"),
    ("Loaded weight is 2,680 pounds including 245 pounds of usable fuel. What minimum payload must come off to meet a 2,400-pound zero fuel limit?", "35 pounds", ["45 pounds", "245 pounds", "280 pounds"], "Exclude the 245 pounds of usable fuel to get a zero fuel weight of 2,435 pounds. Removing 35 pounds of payload brings it to the limit.", "F103 FAA-H-8083-25C p. 10-5, Terms and Definitions, and p. 10-10, Computations With Zero Fuel Weight"),
    ("At higher density altitude, what liftoff speeds result with weight, configuration and lift coefficient unchanged?", "Same IAS, higher TAS", ["Higher IAS, same TAS", "Same IAS, lower TAS", "Lower IAS, same TAS"], "The airplane lifts off at the same indicated airspeed. In the thinner air, that indication corresponds to a higher true airspeed.", "F107 FAA-H-8083-25C p. 11-16, Takeoff Performance"),
    ("In still air, liftoff speed increases 20% with unchanged acceleration. How much longer is the ground roll?", "44% longer", ["20% longer", "40% longer", "24% longer"], "With acceleration unchanged, ground distance varies as speed squared. Multiplying speed by 1.20 multiplies distance by 1.44, an increase of 44%.", "F111 FAA-H-8083-25C pp. 11-15 to 11-16, Takeoff Performance"),
    ("Which combination can trap smoke in a surface inversion during a morning flight?", "Warmer air aloft, stable layer", ["Cooler air aloft, stable layer", "Warmer air aloft, unstable layer", "Cooler air aloft, unstable layer"], "A surface inversion has warmer air above cooler surface air. The stable layer can trap pollutants and reduce visibility despite a smooth ride.", "F115 FAA-H-8083-25C p. 12-13, Inversion"),
    ("Clouds are few at 600 feet, scattered at 900, broken at 2,300 and overcast at 4,000. What is the ceiling?", "2,300 feet", ["900 feet", "4,000 feet", "600 feet"], "The lowest broken or overcast layer sets the ceiling here. The scattered clouds below the 2,300-foot layer do not qualify.", "F119 FAA-H-8083-25C p. 12-17, Ceiling"),
    ("True heading is 194° and magnetic heading is 187°. The deviation card gives a -3° correction at 187°. What compass heading follows?", "184°", ["190°", "191°", "197°"], "Apply the card's signed correction to magnetic heading. Subtracting 3° from 187° gives a compass heading of 184°.", "F123 FAA-H-8083-25C p. 16-8, Deviation, and p. 16-16, Wind Triangle or Vector Analysis"),
    ("A VORTAC sits at 2,000 feet MSL. Directly overhead at 11,100 feet MSL, what should DME read?", "About 1.5 NM", ["About 1.8 NM", "About 0.0 NM", "About 2.2 NM"], "DME measures slant range, which directly overhead is the height above the station. Divide 9,100 feet by about 6,076 feet per nautical mile to get 1.5 NM.", "F127 FAA-H-8083-25C pp. 16-27 to 16-28, Distance Measuring Equipment, and p. 16-11, Converting Knots to Miles Per Hour"),

    ("A 2,100-pound airplane balances at station 40. Removing 100 pounds at station 90 moves the CG to which station?",
     "Station 37.5",
     ["Station 42.5", "Station 37.6", "Station 42.4"],
     "The load was 50 inches aft of the original CG. Divide 100 times 50 by the remaining 2,000 pounds for a 2.5-inch forward shift, giving station 37.5.",
     "F100 FAA-H-8083-25C p. 10-11, Weight Addition or Removal"),
    ("Which item goes into GAMA basic empty weight but lies outside standard empty weight?", "Installed optional radio", ["Unusable fuel in the tanks", "Full supply of engine oil", "Permanent fixed ballast"], "Standard empty weight already includes full engine oil and unusable fuel. Installed optional and special equipment makes up the difference to basic empty weight.", "F104 FAA-H-8083-25C pp. 10-4 to 10-5, Terms and Definitions, Basic Empty Weight and Standard Empty Weight"),
    ("In a steady climb in still air, which quantities reach their maximum at VX and VY respectively?", "Excess thrust, then excess power", ["Excess power, then excess thrust", "Thrust required, then power required", "Power required, then thrust required"], "Maximum excess thrust gives the best angle at VX. Maximum excess power gives the best rate at VY.", "F108 FAA-H-8083-25C pp. 11-7 to 11-8, Angle of Climb and Rate of Climb"),
    ("Ground roll at fixed weight and temperature is 740 feet at 2,000 feet pressure altitude and 920 at 4,000. What does interpolation give at 3,000?", "830 feet", ["785 feet", "875 feet", "810 feet"], "At 3,000 feet pressure altitude, interpolate halfway between the rows. Add 740 and 920 and divide by two to get 830 feet.", "F112 FAA-H-8083-25C p. 11-20, Interpolation, Fig. 11-21"),
    ("Moist unstable air rises from a surface temperature of 78°F and dew point of 56°F. What cloud base does the FAA method estimate?", "5,000 feet AGL", ["4,100 feet AGL", "5,500 feet AGL", "6,300 feet AGL"], "The surface spread is 22°F. Divide by the 4.4°F convergence per 1,000 feet to estimate a base 5,000 feet above ground.", "F116 FAA-H-8083-25C p. 12-14, Temperature/Dew Point Relationship"),
    ("What starts the downdrafts as a thunderstorm enters the mature stage in the FAA model?", "Rain or hail beginning to fall", ["Cloud top spreading into an anvil", "Outflow lifting the surrounding air", "Warm air rising and expanding"], "As rain or hail starts to fall, it drives air downward while warm air continues rising. These opposing currents characterize the mature stage.", "F120 FAA-H-8083-25C p. 12-22, Thunderstorms"),
    ("Cruise is 110 KTAS at 8 gallons per hour. With 90 knots groundspeed, what fuel does a 135 NM leg consume?", "12 gallons", ["9.8 gallons", "10.8 gallons", "16 gallons"], "Use groundspeed to find elapsed time. Dividing 135 NM by 90 knots gives 1.5 hours, and 1.5 times 8 gallons per hour gives 12 gallons.", "F124 FAA-H-8083-25C pp. 16-11 to 16-12, Basic Calculations and Fuel Consumption"),
    ("In level flight well away from a DME station, which flightpath gives a reliable groundspeed after the reading stabilizes?",
     "Tracking directly toward the station",
     ["Flying an arc around the station", "Crossing a radial at right angles", "Tracking across several radials"],
     "DME derives speed from the change in range. It needs stabilized flight directly toward or away from the station for a reliable groundspeed.",
     "F128 FAA-H-8083-25C p. 16-28, Distance Measuring Equipment"),
]

CHECKS = [
    (32 * -15, -480),  # F097
    (314 - 7, 307),  # F121
    (52 + 180, 232),  # F125
    ((975 * 100 + 7500) / 2500, 42),  # F098
    (15 - 3000 / 1000 * 3, 6),  # F114
    (276 + 11, 287),  # F122
    (80 * 36 / 2400, 1.2),  # F099
    (2680 - 245 - 2400, 35),  # F103
    (round(((1 + 20/100) ** 2 - 1) * 100), 44),  # F111
    (187 - 3, 184),  # F123
    (round((11_100 - 2000) / 6076, 1), 1.5),  # F127
    (40 - 100 * (90 - 40) / (2100 - 100), 37.5),  # F100
    ((740 + 920) / 2, 830),  # F112
    (round((78 - 56) / 4.4 * 1000), 5000),  # F116
    (135 / 90 * 8, 12),  # F124
]
