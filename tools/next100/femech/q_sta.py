from math import atan, degrees, exp, pi, radians, sin, sqrt

Q = [
    (
        "A guide points along (3, 4). What component of the force (-8, 3) N acts along it?",
        "2.4 N against the guide direction",
        ["2.4 N in the guide direction", "12 N against the guide direction", "12 N in the guide direction"],
        "Normalize the guide vector to (3/5, 4/5). The projection is (-8 × 3 + 3 × 4)/5 = -2.4 N, opposite the specified direction. Skipping normalization gives -12.",
        "F049 STAT 2.7.4 Vector Projection",
    ),
    (
        "Which reaction components belong on a spatial linkage diagram at an ideal frictionless ball-and-socket joint?",
        "Three forces and no moments",
        ["Two forces and one moment", "Three forces and two moments", "Two forces and no moments"],
        "The ball cannot translate relative to the socket, so the joint can supply force along each of three axes. The joint allows rotation about all three axes, leaving no resisting moment. Including moments would constrain some of those rotations.",
        "F050 STAT 5.2 three-dimensional supports table, Ball & socket",
    ),
    (
        "A 6 kg drive sits 120 mm left of a pivot. Where would a 9 kg motor balance it?",
        "80 mm right of the pivot",
        ["180 mm right of the pivot", "80 mm left of the pivot", "180 mm left of the pivot"],
        "The first moments of mass must cancel at the pivot. Taking right as positive gives 6 × (-120) + 9x = 0, so x = 80 mm. Reversing the mass ratio would put the heavier motor farther from the pivot.",
        "F051 STAT 7.3 eq. 7.3.2",
    ),
    (
        "A slider remains at rest on a level guide under a rightward 45 N push. With a 200 N normal reaction and static friction coefficient 0.40, what friction acts?",
        "45 N to the left",
        ["80 N to the left", "45 N to the right", "80 N to the right"],
        "The maximum available friction is 0.40 × 200 = 80 N. Equilibrium calls for just 45 N to the left to balance the applied push. Using the full 80 N would leave an unbalanced force.",
        "F052 STAT 9.1.1 Coulomb Friction, Figure 9.1.6",
    ),
    (
        "A shaft axis through the origin points along (0, 0.6, 0.8). What signed shaft moment does (0, 5, 10) N applied at (2, 0, 0) m produce?",
        "-4 N·m",
        ["+4 N·m", "-20 N·m", "+20 N·m"],
        "The position vector crossed with the force gives (0, -20, 10) N·m. Project onto the specified unit direction to get -20 × 0.6 + 10 × 0.8 = -4 N·m. Reversing the cross product would reverse the sign.",
        "F053 STAT 4.4.3 Moment about a Line",
    ),
    (
        "Three planar support forces meet at O, with no two parallel. Which change enables resistance to a couple?",
        "Shift one reaction line sideways",
        ["Move one contact along its force line", "Increase the preload at one contact", "Reverse one force on its existing line"],
        "Forces whose lines all pass through O have zero moment there regardless of magnitude or sense. Moving one line sideways gives that reaction a moment arm. Sliding a contact along its line leaves the same rotational instability.",
        "F054 STAT 5.6 Stability and Determinacy, Rule 3",
    ),
    (
        "A stable planar pin-jointed truss has 14 joints and four reaction components. How many bars give static determinacy?",
        "24 bars",
        ["25 bars", "28 bars", "32 bars"],
        "Each joint supplies two scalar equilibrium equations, giving 28 in total. Four equations are needed for the reactions, leaving 28 - 4 = 24 unknown bar forces. A count of 25 assumes just three reaction components.",
        "F055 STAT 6.3.2 Simple Trusses",
    ),
    (
        "With A = 50 cm², Ix = 800 cm⁴ and Iy = 1,800 cm⁴, which gyration radii apply?",
        "4 cm about x, 6 cm about y",
        ["6 cm about x, 4 cm about y", "16 cm about x, 36 cm about y", "36 cm about x, 16 cm about y"],
        "Use the area moment for the indicated axis in each calculation. The radii are √(800/50) = 4 cm and √(1,800/50) = 6 cm. The intermediate values 16 and 36 have units of square centimeters.",
        "F056 STAT 10.6 eq. 10.6.1",
    ),
    (
        "In a closed force triangle, 900 N lies opposite 60°. What tension lies opposite 30°?",
        "520 N",
        ["450 N", "779 N", "1,559 N"],
        "Each side divided by the sine of its opposite angle gives the same value. The tension is 900 sin 30°/sin 60°, about 520 N. Inverting the ratio would assign the larger force to the smaller angle.",
        "F057 STAT 3.4.3-3.4.4 Force Triangle and Trigonometric Methods",
    ),
    (
        "A massless pin connects only levers P and Q and pushes Q westward. How does the pin act on P and on the pair?",
        "Eastward on P, absent on the pair",
        ["Westward on P, absent on the pair", "Eastward on P, eastward on the pair", "Westward on P, westward on the pair"],
        "The pin exerts equal and opposite forces on the two levers, so its force on P points east. Those forces cancel when both levers and the pin are isolated together. Keeping one pin force on the assembly would count an internal action as an external load.",
        "F058 STAT 6.2 Interactions between members",
    ),
    (
        "Which in-plane area property combines with Ix to give polar inertia at point P on the x-axis?",
        "Second moment about the perpendicular through P",
        ["Second moment about the parallel centroidal axis", "First moment about the perpendicular through P", "First moment about the parallel centroidal axis"],
        "Use two perpendicular in-plane axes crossing at the pole. Each area element contributes the sum of its squared distances to those axes, so J at P equals Ix plus the other second moment. First moments use unsquared distances.",
        "F059 STAT 10.5 eq. 10.5.2",
    ),
    (
        "A stationary flat belt wraps 180° around a drum. With static friction coefficient 0.25, what minimum slack tension holds 6 kN on the tight side?",
        "2.74 kN",
        ["1.25 kN", "4.05 kN", "3.36 kN"],
        "At impending slip the tension ratio is exp(0.25 × π) because a half turn is π radians. The minimum slack tension is 6/exp(0.25 × π) = 2.74 kN. Using a full turn would give 1.25 kN.",
        "F060 STAT 9.5 Flexible Belts eq. 9.5.1",
    ),
    (
        "A rail carries 500 N down at O and 200 N up 600 mm to the right. Where does the single resultant act?",
        "400 mm left of O",
        ["400 mm right of O", "171 mm left of O", "171 mm right of O"],
        "The resultant is 300 N downward and must reproduce the counterclockwise moment of 200 × 600 N·mm about O. Its offset is 120,000/300 = 400 mm to the left. Adding the force magnitudes would give an incorrect 171 mm arm.",
        "F061 STAT 4.7 Determining Equivalence and Parallel Forces",
    ),
    (
        "Replacing a distributed load on a simply supported machine bed with its equivalent resultant preserves which quantities?",
        "Vertical reactions at the end supports",
        ["Shear throughout the loaded region", "Bending moment at the load centroid", "Peak bending moment within the bed"],
        "The replacement preserves total force and moment for the whole bed, so the support reactions agree. A cut inside the distributed load includes only part of that load. The single force cannot reproduce that partial distribution at each cut.",
        "F062 STAT 4.6 Equivalent Transformations, 4.7 Statically Equivalent Systems",
    ),
    (
        "A truss cut crosses two chords and one diagonal. Their lines intersect at three distinct points. Which moment center isolates the upper chord force?",
        "Intersection of the lower chord and the diagonal",
        ["Intersection of the upper chord and the diagonal", "Midpoint of the exposed upper chord", "Intersection of the upper and lower chord lines"],
        "Provided the three lines meet pairwise at distinct points, the other two forces have zero moment about their intersection. The upper chord still has a moment arm there. Taking moments on its own line would eliminate the force being sought.",
        "F063 STAT 6.5.1 Method of Sections, 4.1 Moment of Force, 5.4 Equilibrium",
    ),
    (
        "At impending slip with μs = 0.40, what angle separates the resultant contact force from the normal?",
        "21.8°",
        ["23.6°", "68.2°", "66.4°"],
        "At impending motion the friction-to-normal ratio is 0.40. This is the tangent of the angle from the normal, giving arctan(0.40) = 21.8°. The complementary 68.2° is measured from the guide surface.",
        "F064 STAT 9.1.2 Friction Angle and Friction Resultant eq. 9.1.2",
    ),
]

CHECKS = [
    ((-8*3 + 3*4) / sqrt(3**2 + 4**2), -2.4),  # F049
    (6*120/9, 80),  # F051
    (-min(45, 200*.40), -45),  # F052
    ((0*0 - 2*10)*.6 + (2*5 - 0*0)*.8, -4),  # F053
    (2*14 - 4, 24),  # F055
    (sqrt(800/50), 4), (sqrt(1800/50), 6),  # F056
    (round(900*sin(radians(30))/sin(radians(60))), 520),  # F057
    (round(6 / exp(.25*pi), 2), 2.74),  # F060
    (200*600 / (200-500), -400),  # F061
    (round(degrees(atan(.4)), 1), 21.8),  # F064
]
