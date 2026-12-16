from math import atan2, degrees, exp, pi, radians, sin, sqrt

Q = [
    (
        "Given v(0) = -2 m/s and a(t) = 3t² m/s² for t in seconds, what is v(2)?",
        "6 m/s in the positive direction",
        ["10 m/s in the positive direction", "6 m/s in the negative direction", "10 m/s in the negative direction"],
        "Integrate 3t² from 0 to 2 to obtain a velocity gain of 2³ = 8 m/s. Adding the signed starting velocity gives -2 + 8 = 6 m/s. Using the initial speed without its sign would give 10 m/s.",
        "F065 UP1 3.6 eq. 3.18",
    ),
    (
        "A belt moves right faster than the crate sliding on it. For a 240 N normal load, μk = 0.25 and μs = 0.35, what friction acts on the crate?",
        "60 N to the right",
        ["60 N to the left", "84 N to the left", "84 N to the right"],
        "Relative to the belt the crate slides left, so the belt exerts friction to the right. Sliding calls for the kinetic coefficient, giving 0.25 × 240 = 60 N. The larger 84 N is the static limit.",
        "F066 UP1 6.2 Friction eq. 6.2",
    ),
    (
        "A cart has 20 kg·m/s eastward momentum. A triangular net force pulse peaks at 6 kN westward over 12 ms. What momentum remains?",
        "16 kg·m/s westward",
        ["16 kg·m/s eastward", "52 kg·m/s westward", "52 kg·m/s eastward"],
        "The impulse is the triangular area, 6,000 × 0.012/2 = 36 N·s westward. Taking east as positive gives 20 - 36 = -16 kg·m/s. Treating the peak as constant throughout the pulse doubles the impulse.",
        "F067 UP1 9.2 eqs. 9.3, 9.7",
    ),
    (
        "A wheel rolls left at 3 m/s without slipping. What are its top and bottom ground velocities?",
        "Top 6 m/s left, bottom stationary",
        ["Top 3 m/s left, bottom stationary", "Top stationary, bottom 6 m/s left", "Top stationary, bottom 3 m/s left"],
        "The bottom point is instantaneously at rest on the ground. Relative to the center, the rim speed is therefore 3 m/s. At the top the rotational velocity points left too, giving 3 + 3 = 6 m/s left.",
        "F068 UP1 11.1 Figure 11.3 and eq. 11.1, 10.3 tangential speed",
    ),
    (
        "What is the undamped natural frequency of a 4 kg mass on a massless 1,600 N/m linear spring?",
        "3.18 Hz",
        ["6.37 Hz", "20.0 Hz", "63.7 Hz"],
        "The angular frequency is √(1,600/4) = 20 rad/s. Divide by 2π radians per cycle to obtain 3.18 Hz. Reporting 20 Hz would confuse radians per second with cycles per second.",
        "F069 UP1 15.1 eqs. 15.9-15.11",
    ),
    (
        "A cutter moves 4 m/s north relative to its carriage traveling 3 m/s east. What ground velocity results?",
        "5 m/s, 53.1° north of east",
        ["7 m/s, 53.1° north of east", "5 m/s, 36.9° north of east", "7 m/s, 36.9° north of east"],
        "Add the perpendicular velocity vectors to get speed √(3² + 4²) = 5 m/s. Measured from east, the angle is arctan(4/3) = 53.1°. Reversing the ratio measures the complementary angle from north.",
        "F070 UP1 4.5 eq. 4.33",
    ),
    (
        "A 200-kg load hangs from one vertical cable and slows at 2 m/s² while descending. What tension results (g = 9.81 m/s²)?",
        "2,362 N",
        ["1,562 N", "1,962 N", "400 N"],
        "Slowing during descent means the acceleration is upward. Balancing forces gives T - mg = ma, so T = 200(9.81 + 2) = 2,362 N. Subtracting 2 would describe acceleration downward.",
        "F071 UP1 5.3 eq. 5.3, 5.4 Mass and Weight, 5.6 Tension",
    ),
    (
        "A 10 kg link has inertia 4.5 kg·m² about a hinge 0.30 m from its mass center. What is the inertia about the parallel central axis?",
        "3.6 kg·m²",
        ["5.4 kg·m²", "1.5 kg·m²", "7.5 kg·m²"],
        "Shifting from the central axis to the hinge adds 10 × 0.30² = 0.9 kg·m². Undo that shift to get 4.5 - 0.9 = 3.6 kg·m². Adding the term again would move farther from the desired central value.",
        "F072 UP1 10.5 eq. 10.20",
    ),
    (
        "A fixed-axis friction roller of diameter 40 mm turns 135°. How far does the bar advance without slip?",
        "47.1 mm",
        ["94.2 mm", "23.6 mm", "31.4 mm"],
        "Without slip the bar advances by the arc length passing the contact. Multiply the 20 mm radius by 135π/180 radians to get 47.1 mm. Using the diameter as the radius doubles the travel.",
        "F073 DRIVE slide 21 Drive Kinematics/Force Output",
    ),
    (
        "An underdamped 5-kg oscillator has viscous damping of 2 N·s/m. What percentage of its initial amplitude envelope remains after 5 s of free motion?",
        "36.8% remains",
        ["13.5% remains", "60.7% remains", "63.2% remains"],
        "The envelope ratio is exp[-bt/(2m)]. Substitution gives exp[-2 × 5/(2 × 5)] = exp(-1), leaving 36.8%. The complementary 63.2% is the fraction lost.",
        "F074 UP1 15.5 eq. 15.24",
    ),
    (
        "A horizontal launch covers 2.4 m while dropping 1.8 m. Ignoring drag, what launch speed is required (g = 10 m/s²)?",
        "4.0 m/s",
        ["2.0 m/s", "3.0 m/s", "5.0 m/s"],
        "The vertical drop sets the flight time at √(2 × 1.8/10) = 0.60 s. Horizontal velocity stays constant, so the launch speed is 2.4/0.60 = 4.0 m/s. Dividing the straight-line distance between the endpoints by time would give 5.0 m/s.",
        "F075 UP1 4.3 eqs. 4.19, 4.22",
    ),
    (
        "A 1,600 N/m linear spring relaxes from 120 to 50 mm compression. What work does it deliver?",
        "9.52 J of positive work",
        ["9.52 J of negative work", "3.92 J of positive work", "3.92 J of negative work"],
        "The spring releases energy as its compression decreases. Its work is 1,600(0.120² - 0.050²)/2 = +9.52 J. Squaring just the 70 mm change would give 3.92 J and omit the initial preload effect.",
        "F076 UP1 8.1 eqs. 8.6-8.7",
    ),
    (
        "A 4 kg cart moving right at 3 m/s latches onto a 6 kg cart moving left at 1 m/s. With negligible external impulse, what velocity follows?",
        "0.60 m/s rightward",
        ["0.60 m/s leftward", "1.80 m/s rightward", "1.80 m/s leftward"],
        "Taking right as positive gives total momentum 4 × 3 - 6 × 1 = 6 kg·m/s. The joined carts move at 6/(4 + 6) = 0.60 m/s rightward. Adding the magnitudes would incorrectly treat both carts as initially moving right.",
        "F077 UP1 9.3 Conservation of Linear Momentum, 9.4 Perfectly Inelastic Collisions",
    ),
    (
        "What angular impulse results from +8 N·m for 0.40 s followed by -5 N·m for 0.80 s?",
        "-0.80 N·m·s",
        ["+0.80 N·m·s", "-7.20 N·m·s", "+7.20 N·m·s"],
        "The two intervals contribute angular impulses of +3.20 and -4.00 N·m·s. Adding them gives -0.80 N·m·s. Adding their magnitudes would hide the reversal of torque.",
        "F078 UP1 11.2 eqs. 11.8-11.9",
    ),
    (
        "A 120 rpm clockwise pinion drives an external spur gear. Pitch radii are 40 and 60 mm respectively. Viewed from the same end, how does the gear rotate?",
        "80 rpm counterclockwise",
        ["80 rpm clockwise", "180 rpm clockwise", "180 rpm counterclockwise"],
        "The pitch circles have equal tangential speed at contact. The larger gear turns at 120 × 40/60 = 80 rpm and external meshing reverses rotation. Using the inverse ratio would make the larger gear turn faster.",
        "F079 DRIVE slide 30 Instantaneous Velocity and Pitch",
    ),
    (
        "A turntable changes uniformly from -8 to +14 rad/s in 5 s. What is its angular displacement?",
        "+15 radians",
        ["-15 radians", "+55 radians", "-55 radians"],
        "The mean signed angular velocity is (-8 + 14)/2 = 3 rad/s. Multiply by 5 s to get +15 radians. Averaging the speed magnitudes ignores the reversal.",
        "F080 UP1 10.2 eqs. 10.9-10.10",
    ),
    (
        "A balanced wheel with central inertia 0.5mR² rolls freely without slipping down a 30° incline. Neglecting rolling resistance, what is its acceleration (g = 9.81 m/s²)?",
        "3.27 m/s²",
        ["2.45 m/s²", "4.91 m/s²", "7.36 m/s²"],
        "The translational acceleration must account for the wheel's rotation. Divide the downslope gravitational component by 1 + I/(mR²) to get 9.81 sin 30°/1.5 = 3.27 m/s². Using 4.91 m/s² ignores rotational inertia.",
        "F081 UP1 11.1 eq. 11.4",
    ),
    (
        "What constant net torque accelerates a 2 kg·m² rotor from rest to 6 rad/s over three revolutions?",
        "1.91 N·m",
        ["3.82 N·m", "12.0 N·m", "0.95 N·m"],
        "The kinetic energy gain is 2 × 6²/2 = 36 J. Three revolutions span 6π radians, so torque equals work divided by angle, 36/(6π) = 1.91 N·m. Using three radians would give 12 N·m.",
        "F082 UP1 10.8 eqs. 10.29-10.30",
    ),
    (
        "Identical coaxial flywheels lock at +180 and -120 rpm. Neglecting external torque, what common rotation results?",
        "30 rpm in the faster wheel's initial sense",
        ["30 rpm in the slower wheel's initial sense", "150 rpm in the faster wheel's initial sense", "150 rpm in the slower wheel's initial sense"],
        "Use positive rotation for the initially faster wheel. Equal inertias make the common speed the signed mean, (180 - 120)/2 = 30 rpm in that wheel's original direction. Averaging the magnitudes would discard the negative angular momentum.",
        "F083 UP1 11.2-11.3 eqs. 11.9-11.11",
    ),
    (
        "A sinusoidal force of amplitude 60 N drives a linear oscillator at its undamped natural frequency of 20 rad/s. With viscous damping of 100 N·s/m, what steady displacement amplitude results?",
        "30.0 mm",
        ["4.77 mm", "60.0 mm", "188.5 mm"],
        "At the specified frequency the stiffness and inertia terms cancel, leaving the damping term bω. The amplitude is 60/(100 × 20) = 0.030 m, or 30.0 mm. Multiplying 20 by 2π again would treat the stated angular frequency as hertz.",
        "F084 UP1 15.6 eq. 15.29",
    ),
]

CHECKS = [
    (-2 + 3*(2**3)/3, 6),  # F065
    (.25*240, 60),  # F066
    (20 - .5*6000*.012, -16),  # F067
    (-3 - 3, -6), (-3 + 3, 0),  # F068
    (round(sqrt(1600 / 4) / (2*pi), 2), 3.18),  # F069
    (sqrt(3**2 + 4**2), 5), (round(degrees(atan2(4, 3)), 1), 53.1),  # F070
    (round(200*(9.81+2)), 2362),  # F071
    (4.5 - 10*.3**2, 3.6),  # F072
    (round((40/2)*radians(135), 1), 47.1),  # F073
    (round(100*exp(-2*5/(2*5)), 1), 36.8),  # F074
    (2.4/sqrt(2*1.8/10), 4.0),  # F075
    (round(1600*(.120**2 - .050**2)/2, 2), 9.52),  # F076
    ((4*3 - 6*1)/(4+6), .6),  # F077
    (round(8*.4 - 5*.8, 2), -.8),  # F078
    (-120*40/60, -80),  # F079
    ((-8+14)*5/2, 15),  # F080
    (round(9.81*sin(radians(30))/(1+.5), 2), 3.27),  # F081
    (round(.5*2*6**2/(3*2*pi), 2), 1.91),  # F082
    ((180-120)/2, 30),  # F083
    (60/(100*20)*1000, 30),  # F084
]
