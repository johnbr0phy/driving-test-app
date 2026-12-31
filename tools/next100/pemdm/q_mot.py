from math import pi

Q = [
    # Form 1
    ("Opposing parallel forces of 240 lbf act 9 inches apart. What couple remains about a point 2 inches beyond the pair?",
     "180 lbf·ft",
     ["140 lbf·ft", "220 lbf·ft", "260 lbf·ft"],
     "The moment arms from the external point are 11 and 2 inches. Opposite moments leave 240 × (11 − 2)/12 = 180 lbf·ft, independent of the point.",
     "F133 MM22 text lines 10-17, Couple moment"),
    ("A weightless curved link rests under two frictionless pin forces alone. Which line transmits force?", "The chord joining pin centers", ["The tangent at the first pin", "The normal at the second pin", "The centerline through the curved span"], "Two forces in equilibrium must balance without a residual couple. Their common line of action passes through both pin centers despite the link's curved shape.", "F137 MM37 text lines 5-11, Two-force member equilibrium"),
    ("A 36 N·m/rad spring turns 30° clockwise from neutral. What's its restoring torque?", "18.85 N·m counterclockwise", ["18.85 N·m clockwise", "9.42 N·m counterclockwise", "9.42 N·m clockwise"], "Convert 30° to π/6 rad before multiplying by stiffness. The torque is 36 × π/6 ≈ 18.85 N·m opposite the imposed rotation.", "F141 MM114 text lines 18-21, Linear torsional spring"),
    ("Axial velocities at a 900 N·s/m viscous damper's ends are 0.7 and 0.3 m/s rightward. Force on faster end?", "360 N left", ["360 N right", "900 N left", "630 N right"], "The ends separate or approach at 0.7 − 0.3 = 0.4 m/s. Viscous damping opposes that relative motion with 900 × 0.4 = 360 N to the left on the faster end.", "F145 MM115 text lines 7-12 + MM115 text lines 25-26, Linear viscous damper"),
    ("A shaft starts at +12 rad/s with constant acceleration −5 rad/s². What's signed displacement after 4 s?", "+8 radians", ["+20 radians", "−8 radians", "−32 radians"], "The initial motion contributes 12 × 4 = 48 rad. Acceleration contributes −5 × 4²/2 = −40 rad, leaving +8 rad despite the reversal.", "F149 MM88 text lines 23-29, Constant angular acceleration"),
    ("A rotor with 3.2 kg·m² inertia must stop from 900 rpm within 25 revolutions at constant deceleration. One brake shoe presses on its 400 mm diameter drum with friction coefficient 0.30. Bearing drag supplies 12 N·m. What shoe normal force is needed?",
     "1.31 kN",
     ["1.51 kN", "1.71 kN", "0.65 kN"],
     "The rotor starts at 94.25 rad/s and turns through 157.1 rad. Deceleration is 94.25²/(2 × 157.1) = 28.27 rad/s², which takes 90.5 N·m. Drag supplies 12 N·m, leaving 78.5 N·m for the shoe. Dividing by 0.30 × 0.200 m gives 1.31 kN. Ignoring drag gives 1.51 kN.",
     "F153 MM99 text lines 15-16, Rotational equation of motion + MM88 text lines 23-29, constant acceleration + MM53 friction torque"),
    # Form 2
    ("A simply supported 12 ft horizontal beam carries 9 kip downward 4 ft from left. Right reaction?", "3 kip upward", ["6 kip upward", "4.5 kip upward", "9 kip upward"], "Balance moments about the left support. The right support must supply 9 × 4 = 36 kip·ft through a 12 ft arm, requiring 3 kip upward.", "F134 MM25 text lines 5-13 + MM20 text lines 14-17, Reaction from moment balance"),
    ("An unloaded truss joint joins two horizontal tension chords and one diagonal. What does the diagonal carry?", "Zero axial load", ["Half the chord load", "The full chord load", "Twice the chord load"], "Only the diagonal could supply a vertical component. Vertical equilibrium at the unloaded joint requires that component, and therefore the entire diagonal force, to vanish.", "F138 MM38 text lines 14-19, Planar truss joint"),
    ("Linear 8 kN/m spring extension rises from 20 to 50 mm beyond free length. Energy added?", "8.4 joules", ["3.6 joules", "10.0 joules", "11.6 joules"], "Subtract the energy already stored at 20 mm. The added energy is 8,000 × (0.050² − 0.020²)/2 = 8.4 J.", "F142 MM104 text lines 31-38, Spring energy change"),
    ("A 25 kg mass uses one 10 kN/m linear spring. What viscous coefficient gives critical damping?", "1,000 N·s/m", ["500 N·s/m", "2,000 N·s/m", "250 N·s/m"], "Use spring stiffness in N/m. The critical damping coefficient is 2√(25 × 10,000) = 1,000 N·s/m.", "F146 MM115 text lines 36-49, Critical damping"),
    ("Fixed-axis disk, ω=−6 rad/s, α=+4 rad/s². Taking increasing angle as positive, what are inward and tangential accelerations at r=0.5 m?",
     "18 and +2 m/s²",
     ["18 and −2 m/s²", "3 and +2 m/s²", "3 and −2 m/s²"],
     "The inward component uses squared speed, 0.5 × (−6)² = 18 m/s². The tangential component follows angular acceleration, 0.5 × 4 = +2 m/s².",
     "F150 MM88 text lines 35-44, Fixed-axis acceleration components"),
    ("A steady 300 rad/s rotor carries 0.20 kg at 4 mm eccentricity. Required force on mass?", "72 N inward", ["72 N outward", "36 N inward", "36 N outward"], "The shaft must accelerate the mass toward the axis. Converting offset to meters gives 0.20 × 0.004 × 300² = 72 N inward.", "F154 MM99 text lines 18-25 + MM88 text lines 42-44, Unbalanced rotating mass"),
    # Form 3
    ("Downward rail loading rises linearly from 2 to 8 kN/m over 5 m. Resultant force?", "25 kN downward", ["15 kN downward", "40 kN downward", "50 kN downward"], "The trapezoid under the loading diagram has average height (2 + 8)/2 = 5 kN/m. Multiplying by 5 m gives 25 kN downward.", "F135 MM32 text lines 17-20, Distributed load integration"),
    ("Two cut truss members intersect at P. The third runs horizontally 3 ft below P. How can its force be isolated?",
     "Sum the moments about point P",
     ["Resolve forces along the third member", "Take moments about the third member's midpoint", "Resolve forces perpendicular to the third member"],
     "The first two unknown forces pass through P, so their moments there vanish. The third retains a 3 ft moment arm and can be solved from that equation.",
     "F139 MM39 text lines 12-20 + MM20 text lines 14-17, Truss section moment balance"),
    ("A 40 kg motor runs at 1,500 rpm on four identical helical steel springs. Each has 6 mm wire, 48 mm mean coil diameter, 8 active coils and a 79 GPa shear modulus. Damping is negligible and the floor is rigid. What fraction of the vertical unbalance force reaches the floor?",
     "6.2%",
     ["1.5%", "24%", "32%"],
     "Each spring has k = 79,000 × 6⁴/(8 × 48³ × 8) = 14.47 N/mm, so four give 57.9 kN/m. Natural frequency is √(57,900/40) = 38.0 rad/s against running speed of 157.1 rad/s, a ratio of 4.13. The transmitted fraction is 1/(4.13² − 1) = 0.062. Counting only one spring would give 1.5%.",
     "F143 MM114 text lines 28-38, Undamped natural frequency + MM117 forced response amplitude + DYM closely coiled spring rate"),
    ("A free linear mode has ζ=0.05 and ωn=40 rad/s. What envelope fraction remains after 0.5 s?", "36.8 percent", ["60.7 percent", "13.5 percent", "63.2 percent"], "The decay exponent is −0.05 × 40 × 0.5 = −1. The remaining envelope fraction is exp(−1) ≈ 0.368.", "F147 MM115 text lines 74-79, Underdamped response"),
    ("A slider moves 0.6 m/s outward along a radial arm turning steadily at 5 rad/s. Transverse acceleration magnitude?", "6.0 m/s²", ["3.0 m/s²", "15.0 m/s²", "1.2 m/s²"], "Constant arm speed removes the angular acceleration term. The Coriolis contribution remains, giving 2 × 5 × 0.6 = 6 m/s².", "F151 MM92 text lines 22-24, Radial sliding in rotating coordinates"),
    ("Torque drops linearly from +19 to −7 N·m over 150° of positive rotation. What's net work?",
     "+15.71 joules",
     ["+24.87 joules", "+34.03 joules", "+9.16 joules"],
     "The average signed torque is (19 − 7)/2 = 6 N·m. The rotation is 150π/180 radians, so the work is 5π ≈ 15.71 J.",
     "F155 MM104 text lines 9-14, Rotational work"),
    # Form 4
    ("Triangular loading rises from zero at x=2 m to maximum at x=11 m. Resultant location from x=0?", "8 m from left", ["5 m from left", "6.5 m from left", "7.33 m from left"], "The loaded length is 11 − 2 = 9 m. Move one third of that length back from the peak to get 11 − 3 = 8 m from the left.", "F136 MM32 text lines 17-20, Equivalent point load position"),
    ("A two-arm pin has no external load. It pushes one arm 4 kN right, 7 kN down. Force on the other?",
     "4 kN left and 7 kN up",
     ["4 kN right and 7 kN up", "4 kN left and 7 kN down", "4 kN right and 7 kN down"],
     "With two arms and no applied pin load, both force components must balance. Reverse the horizontal and vertical directions together.",
     "F140 MM40 text lines 12-17, Frame connection forces"),
    ("An undamped linear oscillator starts 6 mm from equilibrium at 160 mm/s. With ωn=20 rad/s, amplitude?", "10 mm peak", ["14 mm peak", "8 mm peak", "20 mm peak"], "The velocity contribution is 160/20 = 8 mm. Combine the independent initial terms in quadrature to get √(6² + 8²) = 10 mm.", "F144 MM114 text lines 39-45, Free response amplitude"),
    ("Nonzero harmonic forcing excites an undamped linear mode at its natural frequency. What response follows?", "Amplitude grows without a finite steady limit", ["Motion settles at twice the static displacement", "Motion remains bounded with periodic beats", "Amplitude decays toward the static deflection"], "Exact resonance keeps adding energy to the undamped mode. A constant forcing amplitude therefore produces a growing response with no finite steady amplitude.", "F148 MM117 text lines 32-39, Undamped harmonic response"),
    ("Link points lie 3 and 8 in from the instantaneous center. Nearer speed is 15 in/s. Farther speed?", "40 in/s", ["5.63 in/s", "25 in/s", "55 in/s"], "The link's instantaneous angular speed is 15/3 = 5 rad/s. The farther point therefore moves at 5 × 8 = 40 in/s.", "F152 MM94 text lines 8-18, Instantaneous center"),
    ("A punch press flywheel turns at 320 rpm before each stroke. The stroke takes 4.5 kJ, and the motor supplies 0.5 kJ of it while the punch is working. Speed must not fall below 280 rpm. What minimum flywheel moment of inertia is needed?",
     "30.4 kg·m²",
     ["15.2 kg·m²", "34.2 kg·m²", "38.0 kg·m²"],
     "The flywheel must give up 4.5 − 0.5 = 4.0 kJ. Speeds are 33.51 rad/s and 29.32 rad/s, whose squares differ by 263.2 rad²/s². Setting half the inertia times 263.2 equal to 4,000 J gives 30.4 kg·m². Ignoring the motor's contribution gives 34.2 kg·m².",
     "F156 MM104 text lines 15-23, Rigid body kinetic energy + F155 MM104 text lines 9-14, Rotational work"),
]


CHECKS = [
    # MOT-006
    (round((3.2 * (900 * pi / 30) ** 2 / (2 * 25 * 2 * pi) - 12) / (0.30 * 0.200) / 1000, 2), 1.31),
    # MOT-015
    (round(100 / ((1500 * pi / 30) ** 2 / (4 * 79e9 * 0.006 ** 4 / (8 * 0.048 ** 3 * 8) / 40) - 1), 1), 6.2),
    # MOT-024
    (round(2 * (4500 - 500) / ((320 * pi / 30) ** 2 - (280 * pi / 30) ** 2), 1), 30.4),
]
