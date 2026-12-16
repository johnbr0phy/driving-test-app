from math import atan2, cos, degrees, radians, sin

Q = [
    (
        "A mast's straight guy wire runs 3 m east, 4 m north and 12 m down. What horizontal components does 26 kN tension exert on the mast?",
        "6 kN east and 8 kN north",
        ["8 kN east and 6 kN north", "15.6 kN east and 20.8 kN north", "20.8 kN east and 15.6 kN north"],
        "The wire length is √(3² + 4² + 12²) = 13 m. Multiplying 26 kN by 3/13 and 4/13 gives 6 kN east and 8 kN north. Using the 5 m plan length assigns the entire tension to the horizontal plane.",
        "F037 STAT 2.5.3-2.5.4, 3.4",
    ),
    (
        "A 600 lbf downward load acts 18 in right of pin P and 6 in above it. What couple accompanies the load when moved to P?",
        "900 ft·lbf clockwise",
        ["300 ft·lbf clockwise", "900 ft·lbf counterclockwise", "300 ft·lbf counterclockwise"],
        "The original load tends to turn the bracket clockwise about P. Its perpendicular arm is the horizontal 18 in, so the added couple is 600 × 18/12 = 900 ft·lbf. The 6 in offset runs parallel to the load.",
        "F038 STAT 4.7 Force-Couple Systems",
    ),
    (
        "Unloaded truss pin B joins straight chord ABC and diagonal BD at 45°. AB carries 8 kN tension. What forces do BC and BD carry?",
        "BC in 8 kN tension, BD unloaded",
        ["BC in 8 kN compression, BD unloaded", "BC in 8 kN tension, BD in 8 kN tension", "BC in 8 kN compression, BD in 8 kN tension"],
        "Resolve forces perpendicular to the chord. Only BD has a component in that direction, so its force must vanish for equilibrium. BC must pull with 8 kN in the opposite direction to AB, which puts BC in tension too.",
        "F039 STAT 6.3.4 Zero-Force Members",
    ),
    (
        "A plate of area 600 cm² has its centroid at x = 15 cm. Removing 100 cm² centered at x = 25 cm shifts the centroid to which coordinate?",
        "x = 13.0 cm",
        ["x = 10.8 cm", "x = 16.4 cm", "x = 18.0 cm"],
        "Subtract the opening's first moment and area. The new coordinate is (600 × 15 - 100 × 25)/(600 - 100) = 13.0 cm. Dividing by the original area gives 10.8 cm and ignores the loss of material in the denominator.",
        "F040 STAT 7.5.1 eq. 7.5.1",
    ),
    (
        "What resultant combines 8 kN east, 5 kN west and 4 kN north at a ring?",
        "5 kN, north of east",
        ["5 kN, north of west", "7 kN, north of east", "7 kN, north of west"],
        "Opposing east and west forces leave 3 kN east. Combining that with 4 kN north gives √(3² + 4²) = 5 kN in the northeast quadrant. Adding the perpendicular components as scalars would give 7 kN.",
        "F041 STAT 2.6, 4.7 Resultant Forces",
    ),
    (
        "A ramp rises 20° to the right. Which way does it push a smooth roller?",
        "20° left of vertical, upward",
        ["20° right of vertical, upward", "70° left of vertical, upward", "70° right of vertical, upward"],
        "The ramp pushes perpendicular to its surface. Rotating a level support 20° upward to the right tilts its upward normal 20° to the left. The complementary 70° angle is measured from the horizontal.",
        "F042 STAT 5.2 support reactions",
    ),
    (
        "What is the second moment of a 10-in-wide, 12-in-high rectangular section about its bottom edge?",
        "5,760 in⁴",
        ["1,440 in⁴", "4,000 in⁴", "1,000 in⁴"],
        "For the horizontal base, cube the vertical dimension and use 10 × 12³/3 = 5,760 in⁴. Dividing by 12 instead gives 1,440 in⁴ about the parallel centroidal axis.",
        "F043 STAT 10.2.1 eq. 10.2.2",
    ),
    (
        "An upward lift of 200 lbf acts on an 800 lbf skid on level ground. With static and kinetic friction coefficients of 0.40 and 0.30, what horizontal pull initiates sliding if tipping is prevented?",
        "240 lbf",
        ["180 lbf", "320 lbf", "400 lbf"],
        "The lift reduces the normal force to 800 - 200 = 600 lbf. At impending sliding, the static limit is 0.40 × 600 = 240 lbf. The kinetic coefficient applies once the skid moves.",
        "F044 STAT 9.1 Dry Friction",
    ),
    (
        "Opposing horizontal 250 N forces act 0.8 m apart vertically. The upper points left. What couple results?",
        "200 N·m counterclockwise",
        ["400 N·m counterclockwise", "200 N·m clockwise", "400 N·m clockwise"],
        "Take moments about a point on the lower line of action. The upper force turns the body counterclockwise with moment 250 × 0.8 = 200 N·m. Using the full spacing for each force counts the separation twice.",
        "F045 STAT 4.5 eq. 4.5.1",
    ),
    (
        "A stationary L-shaped link carries only pin forces at its ends P and Q. Which line carries the force at P?",
        "Straight line through P and Q",
        ["Centerline of the leg ending at P", "Line through P parallel to the leg at Q", "Perpendicular to PQ through P"],
        "Taking moments about Q eliminates its pin force. For the force at P to have zero moment about Q, its line must pass through Q as well. Following a local leg of the bent link would leave a moment.",
        "F046 STAT 6.1 Structures, 6.6 Frames and Machines",
    ),
    (
        "Loading tapers linearly from 8 kN/m downward at the left to zero over 9 m. Which resultant applies?",
        "36 kN down, 3 m from the left",
        ["72 kN down, 3 m from the left", "36 kN down, 6 m from the left", "72 kN down, 6 m from the left"],
        "The triangular load diagram has area 9 × 8/2 = 36 kN. Its centroid lies one third of the length from the heavy end, or 3 m from the left. Measuring from the zero end would place the load too far right.",
        "F047 STAT 7.8.1-7.8.2 Distributed Loads",
    ),
    (
        "A 30 cm² flange has centroidal inertia 90 cm⁴. What inertia applies about a parallel axis 6 cm away?",
        "1,170 cm⁴",
        ["1,080 cm⁴", "270 cm⁴", "990 cm⁴"],
        "The parallel-axis term adds 30 × 6² = 1,080 cm⁴ to the centroidal value. Including the flange's own 90 cm⁴ gives 1,170 cm⁴. The offset term alone omits how the area spreads about its centroid.",
        "F048 STAT 10.3 eq. 10.3.1",
    ),
    (
        "What moment does F = (6, 8) kN at r = (4, 3) m produce about the origin?",
        "14 kN·m counterclockwise",
        ["50 kN·m counterclockwise", "14 kN·m clockwise", "50 kN·m clockwise"],
        "The upward component contributes 4 × 8 = 32 kN·m counterclockwise. The rightward component above O contributes 3 × 6 = 18 kN·m clockwise. Subtracting these opposing moments leaves 14 kN·m counterclockwise.",
        "F049 STAT 4.3.2, 4.4 Scalar Moments",
    ),
    (
        "Two symmetric sling legs rise 30° above horizontal. What tensions support a stationary 18 kN load?",
        "18.0 kN per leg",
        ["9.0 kN per leg", "10.4 kN per leg", "36.0 kN per leg"],
        "Each leg supplies 9 kN vertically. Because the angle is measured above horizontal, the vertical component is T sin 30°, giving T = 9/0.5 = 18.0 kN. Using cosine would treat the angle as measured from vertical.",
        "F050 STAT 3.4 2D Particle Equilibrium",
    ),
    (
        "Joint analysis with tension positive gives -12 kN for truss member JK. What force does JK exert on joint J?",
        "12 kN away from K, in compression",
        ["12 kN toward K, in compression", "12 kN toward K, in tension", "12 kN away from K, in tension"],
        "The assumed pull points from J toward K. The negative result reverses that direction, so JK pushes J away from K with 12 kN. A push on the joint means the member is in compression.",
        "F051 STAT 6.4.1 Method of Joints",
    ),
    (
        "A uniform rectangular cabinet weighs 800 lbf. Its base spans 3 ft along the push direction. Without sliding, what horizontal push 4 ft above level ground starts tipping it?",
        "300 lbf",
        ["600 lbf", "400 lbf", "1,200 lbf"],
        "At impending tip, the ground reaction passes through the leading edge. The weight acts 1.5 ft from that edge, so the moment balance gives 800 × 1.5/4 = 300 lbf. Using the full base width doubles the restoring moment.",
        "F052 STAT 9.2 Slipping vs. Tipping, 5.3 Equilibrium",
    ),
]

CHECKS = [
    (26 * 3 / (3**2 + 4**2 + 12**2)**0.5, 6),  # F037
    (26 * 4 / (3**2 + 4**2 + 12**2)**0.5, 8),
    (-600 * 18 / 12, -900),  # F038
    (0 / sin(radians(45)), 0),  # F039
    (8 - 0 * cos(radians(45)), 8),
    ((600 * 15 - 100 * 25) / (600 - 100), 13),  # F040
    (((8 - 5)**2 + 4**2)**0.5, 5),  # F041
    (round(degrees(atan2(sin(radians(20)), cos(radians(20)))), 5), 20),  # F042
    (10 * 12**3 / 3, 5760),  # F043
    ((800 - 200) * 0.40, 240),  # F044
    (250 * 0.8, 200),  # F045
    (9 * 8 / 2, 36),  # F047
    (9 / 3, 3),
    (90 + 30 * 6**2, 1170),  # F048
    (4 * 8 - 3 * 6, 14),  # F049
    (round(18 / (2 * sin(radians(30))), 1), 18),  # F050
    (800 * (3/2) / 4, 300),  # F052
]
