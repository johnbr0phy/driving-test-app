from math import ceil, pi

Q = [
    # Form 1
    ("A closed steel cylinder has a 1.2 m inside diameter and holds 2.4 MPa gauge. Allowable plate stress is 120 MPa. Its longitudinal weld seam has 85% of plate strength, and girth seams have full strength. Add 2 mm for corrosion. What is the thinnest adequate even-millimeter plate?",
     "18 mm plate",
     ["16 mm plate", "14 mm plate", "10 mm plate"],
     "Hoop stress acts across the longitudinal seam, so allow 0.85 × 120 = 102 MPa there. Thickness is 2.4 × 600/102 = 14.1 mm. Adding 2 mm for corrosion gives 16.1 mm, which 16 mm plate just misses, so use 18 mm. Skipping the seam reduction would give 12 + 2 = 14 mm.",
     "F157 IPRES text lines 8-19, Cylinder hoop stress + F159 IPRES text lines 20-24, Cylinder axial stress"),
    ("Thin sphere, 500 mm inner radius, 5 mm wall, 1.2 MPa net internal pressure. Tangential stresses?",
     "60 MPa in both directions",
     ["120 MPa in both directions", "60 MPa and 120 MPa", "30 MPa and 60 MPa"],
     "Each tangent direction carries the same membrane stress in a sphere. The value is 1.2 × 500/(2 × 5) = 60 MPa in tension.",
     "F161 IPRES text lines 8-13 + IPRES text lines 29-30, Spherical shell"),
    ("Available NPSH is 11 ft. Suction loss falls from 6 to 2 ft at fixed flow, temperature, tank pressure and level. Result?", "15 ft available", ["7 ft available", "17 ft available", "13 ft available"], "The suction line saves 6 − 2 = 4 ft of head. With the remaining terms fixed, available net positive suction head rises by the same amount to 15 ft.", "F165 MECH PDF p. 99, Pump suction margin"),
    ("An air compressor gains an intercooler. At unchanged second-stage inlet pressure, what changes there?",
     "Temperature falls and density rises",
     ["Temperature falls and density falls", "Temperature rises and density rises", "Temperature rises and density falls"],
     "The intercooler removes heat from air leaving the first stage. At the same pressure the cooler air entering the second stage has a greater density.",
     "F169 HYD PDF p. 89, Compressor intercooling"),
    ("A slidewire RTD bridge's galvanometer reads zero after adjustment. Which reading gives temperature?", "Calibrated slider position", ["Residual detector current", "Bridge excitation voltage", "Detector coil resistance"], "Zero detector current indicates bridge balance. At balance the calibrated slidewire setting corresponds to the RTD resistance and therefore to temperature.", "F173 SENS PDF p. 31, RTD bridge null"),
    # Form 2
    ("A cover closes a 200 mm bore cylinder at 3 MPa. Pressure reaches a seal ring of 240 mm effective diameter. Twelve equally loaded bolts share the thrust, and bolt tension picks up 20% of any separating load. Contact must survive 1.5 times the pressure thrust. What minimum preload does each bolt need?",
     "13.6 kN",
     ["9.4 kN", "17.0 kN", "3.4 kN"],
     "Pressure acts out to the seal, so thrust is 3 × π × 240²/4 = 135.7 kN, or 11.31 kN per bolt. With the 1.5 factor this is 16.96 kN. Only the 80% not carried by the bolt relieves the clamp, so preload must be 0.80 × 16.96 = 13.6 kN. Using the 200 mm bore gives 9.4 kN.",
     "F158 IPRES text lines 20-23, Axial end load + F086 BOLTS PDF p. 27, Member unloading, Eq. 28"),
    ("In a constant-bore line, square elbows replace sweeping bends at unchanged flow and straight length. Which term increases?",
     "Loss at the fittings",
     ["Loss along straight sections", "Elevation head at the outlet", "Velocity head at the inlet"],
     "Abrupt direction changes produce extra local pressure losses. Equal straight lengths and unchanged inlet and outlet states do not remove those fitting losses.",
     "F162 PUMP PDF p. 33, Piping layout losses"),
    ("Parallel pumps share a header. Each branch has an automatic valve that stops reverse flow when idle. Which type?",
     "Discharge check valve",
     ["Discharge relief valve", "Suction throttle valve", "Suction pressure regulator"],
     "Header pressure can force fluid backward through the idle branch. A discharge check valve in that branch seats when the pressure differential reverses.",
     "F166 HYD PDF p. 63, Check valve operation"),
    ("A 300 Ω sensor needs 120 Ω equivalent resistance. Which resistor connects in parallel?", "200 ohms", ["180 ohms", "420 ohms", "500 ohms"], "For parallel branches, 1/120 = 1/300 + 1/R. Subtract the sensor conductance to obtain 1/R = 1/200, requiring 200 Ω.", "F170 ELECT PDF p. 131, Parallel resistors, Eq. 2-11"),
    ("With equal percentage scaling, proportional band narrows from 40% to 25%. How does gain magnitude change?", "It rises from 2.5 to 4", ["It falls from 4 to 2.5", "It falls from 0.4 to 0.25", "It rises from 0.25 to 0.4"], "Divide 100 by the proportional band expressed as a percent. The initial gain is 100/40 = 2.5 and the new gain is 100/25 = 4.", "F174 CTRL PDF p. 129, Proportional band and gain"),
    # Form 3
    ("A thin closed cylinder has 200 mm inner radius and 3 MPa net pressure. What thickness develops 75 MPa longitudinal stress?",
     "4 mm wall",
     ["8 mm wall", "2 mm wall", "6 mm wall"],
     "End thrust loads the cylinder wall along its axis. Solving the longitudinal relation for thickness gives 3 × 200/(2 × 75) = 4 mm.",
     "F159 IPRES text lines 20-24, Cylinder axial stress"),
    ("A hydraulic jack has a 0.75 in diameter plunger with a 1.5 in stroke and a 3.5 in diameter ram. Its handle gives a 12 to 1 force advantage at the plunger. Overall force efficiency is 85%. What handle force raises 12,000 lbf steadily?",
     "54 lbf",
     ["46 lbf", "39 lbf", "252 lbf"],
     "Fluid pressure links the pistons by area, a ratio of (3.5/0.75)² = 21.78. The ideal plunger force is 12,000/21.78 = 551 lbf. Losses raise it to 551/0.85 = 648 lbf, and the 12 to 1 handle needs 54 lbf. Stroke affects only the number of pumps. Using the diameter ratio unsquared gives 252 lbf.",
     "F163 AMG PDF p. 176 + AMG PDF p. 177, Pascal's law + HYD Pressure and force + MM107 efficiency"),
    ("An air-to-open actuator vents to zero gauge pressure. Its return spring exceeds opposing loads. Where does the valve settle?",
     "At its closed stop",
     ["At its open stop", "At its previous travel", "At half of full travel"],
     "Air pressure supplies the opening force. Once that force disappears, the spring has sufficient force to drive the valve closed.",
     "F167 HYD PDF p. 67, Pneumatic return action"),
    ("A linear RTD reads 119.25 Ω. Calibration gives 100 Ω at 0°C and α=0.00385/°C. Indicated temperature?", "50°C", ["31°C", "19.25°C", "59.25°C"], "The measured change is 19.25 Ω. Each degree adds 100 × 0.00385 = 0.385 Ω, so the temperature is 19.25/0.385 = 50°C.", "F171 SENS PDF p. 20, RTD coefficient"),
    ("A stable proportional loop holds speed error with actuator travel remaining. Which action can eliminate offset?", "Integrate error over time", ["Differentiate error over time", "Widen the proportional band", "Limit available actuator travel"], "A persistent error keeps changing the integral contribution until the error reaches zero. This requires a stable tuned loop and enough actuator authority.", "F175 CTRL PDF p. 143 + CTRL PDF p. 154, Integral action"),
    # Form 4
    ("A vessel contains 150 psig against atmosphere. Which radial stresses apply inside and outside respectively?", "−150 psi and zero", ["+150 psi and zero", "Zero and −150 psi", "−150 psi at both"], "Internal pressure compresses the inner surface with radial stress −150 psi. Atmospheric exposure imposes zero gauge pressure at the outer surface.", "F160 IPRES text lines 25-28, Through-wall boundary stresses"),
    ("A pump moves 250 US gpm of oil at 0.86 specific gravity. Gauges read −4 psig at suction and 85 psig at discharge, with the discharge gauge 3 ft higher. Both pipes have the same bore, water weighs 62.4 lbf/ft³ and pump efficiency is 72%. What shaft power is required?",
     "18 hp",
     ["13 hp", "17 hp", "21 hp"],
     "The pressure rise is 85 − (−4) = 89 psi. In oil weighing 53.66 lbf/ft³ that is 89 × 144/53.66 = 238.8 ft, or 241.8 ft with the 3 ft rise. Fluid power is 250 × 241.8 × 0.86/3,960 = 13.1 hp, and dividing by 0.72 gives about 18 hp. Subtracting the suction reading instead gives about 17 hp.",
     "F164 PUMP PDF p. 13, Fluid horsepower + PUMP pump efficiency and head definitions"),
    ("Trapped ideal gas at 45 psig compresses isothermally from 4 to 3 L. Atmospheric pressure is 15 psi. Final gauge pressure?", "65 psig", ["60 psig", "80 psig", "30 psig"], "Start at 45 + 15 = 60 psia. At constant temperature, final absolute pressure is 60 × 4/3 = 80 psia. Subtract atmospheric pressure to get 65 psig.", "F168 AMG PDF p. 173, Boyle's law"),
    ("A linearized thermocouple reads +4.0 mV. Sensitivity is 40 µV/°C and reference 25°C. Measuring junction temperature?", "125°C", ["100°C", "75°C", "185°C"], "Convert 4.0 mV to 4,000 µV. Dividing by 40 µV/°C gives a temperature rise of 100°C above the reference. Add 25°C to get 125°C.", "F172 SENS PDF p. 25, Thermocouple potential"),
    ("Error holds at +6%. What does ideal derivative action contribute during the plateau?", "Zero output contribution", ["Constant positive contribution", "Steadily rising contribution", "Constant negative contribution"], "The derivative term responds to the rate of error change. A steady 6% error has zero slope, so the derivative contribution vanishes.", "F176 CTRL PDF p. 145, Derivative action"),
]


CHECKS = [
    # SYS-001
    (2 * ceil((2.4 * 600 / (0.85 * 120) + 2) / 2), 18),
    # SYS-006
    (round(3 * pi * 240 ** 2 / 4 / 12 * 1.5 * (1 - 0.20) / 1000, 1), 13.6),
    # SYS-012
    (round(12000 * (0.75 / 3.5) ** 2 / 0.85 / 12), 54),
    # SYS-017
    (round(250 * (89 * 144 / (62.4 * 0.86) + 3) * 0.86 / 3960 / 0.72), 18),
]
