from math import cos, radians

Q = [
    (
        "A cart slows uniformly from 15 to 9 m/s along 24 m of straight track. What acceleration results?",
        "3.00 m/s² opposite travel",
        ["0.75 m/s² opposite travel", "3.00 m/s² along travel", "0.75 m/s² along travel"],
        "Take forward as positive. Constant acceleration gives (9² - 15²)/(2 × 24) = -3.00 m/s², so acceleration points backward. Squaring the speed change instead of subtracting the squared speeds gives the wrong magnitude.",
        "F053 UP1 3.4 eq. 3.14",
    ),
    (
        "Two point masses orbit the same axis, 4 kg at radius 1 m and 6 kg at radius 2 m. What is their combined rotational inertia?",
        "28 kg·m²",
        ["16 kg·m²", "22 kg·m²", "50 kg·m²"],
        "Square each perpendicular distance before multiplying by its mass. The sum is 4 × 1² + 6 × 2² = 28 kg·m². Using the distances without squaring gives 16 and has the wrong units.",
        "F054 UP1 10.4 eq. 10.17, STAT 10.8",
    ),
    (
        "A wheel slows at 6 rad/s² from 2 rad/s clockwise. What tangential acceleration occurs at radius 1.5 m?",
        "9 m/s² counterclockwise",
        ["6 m/s² counterclockwise", "9 m/s² clockwise", "6 m/s² clockwise"],
        "Slowing clockwise rotation gives counterclockwise angular acceleration. The tangential component is 1.5 × 6 = 9 m/s² in that sense. The value 1.5 × 2² = 6 m/s² describes inward acceleration.",
        "F055 UP1 10.3 Relating Angular and Translational Quantities",
    ),
    (
        "How much net work is done as a 95 kg sled slows from 4 to 2 m/s?",
        "570 J of negative work",
        ["190 J of negative work", "570 J of positive work", "190 J of positive work"],
        "Net work equals the change in kinetic energy, so the result is 95 × (2² - 4²)/2 = -570 J. The negative sign reflects energy lost from motion. Squaring the difference in speeds would give a magnitude of just 190 J.",
        "F056 UP1 7.2-7.3 Work-Energy Theorem",
    ),
    (
        "A 1,200 kg trolley experiences 2.4 kN eastward traction and 0.6 kN westward drag. What horizontal acceleration results?",
        "1.50 m/s² eastward",
        ["2.50 m/s² eastward", "1.50 m/s² westward", "2.50 m/s² westward"],
        "The forces oppose each other, leaving 2,400 - 600 = 1,800 N eastward. Divide the net force by 1,200 kg to get 1.50 m/s² eastward. Adding the drag magnitude would give 2.50 m/s².",
        "F057 UP1 5.3 Newton's Second Law",
    ),
    (
        "A towline pulls a sled forward at 30° above horizontal. At 2 m/s horizontal speed, what power does 850 N tension deliver?",
        "1.47 kW",
        ["0.85 kW", "1.70 kW", "1.96 kW"],
        "The component parallel to motion is 850 cos 30° newtons. Its power is 850 × 2 × cos 30° = 1,472 W, about 1.47 kW. Using the entire tension would give 1.70 kW even though the lifting component does no work.",
        "F058 UP1 7.4 Power",
    ),
    (
        "A truck holds 36 km/h on a circular ramp of radius 25 m. Which acceleration applies?",
        "4 m/s² toward the center",
        ["2 m/s² toward the center", "4 m/s² away from the center", "2 m/s² away from the center"],
        "Convert 36 km/h to 10 m/s. The velocity changes direction at constant speed, giving inward acceleration of 10²/25 = 4 m/s². Using the 50 m diameter in place of the radius halves that result.",
        "F059 UP1 4.4 Uniform and Nonuniform Circular Motion",
    ),
    (
        "A fixed-axis drum has inertia 50 kg·m². A 600 N·m clockwise drive opposes 50 N·m of friction. What angular acceleration results?",
        "11 rad/s² clockwise",
        ["13 rad/s² clockwise", "11 rad/s² counterclockwise", "13 rad/s² counterclockwise"],
        "Friction opposes the drive, leaving a net clockwise torque of 600 - 50 = 550 N·m. Dividing by the mass moment of inertia gives 550/50 = 11 rad/s² clockwise. Adding friction would wrongly treat it as a second driving torque.",
        "F060 UP1 10.7 eq. 10.25",
    ),
]

CHECKS = [
    ((9**2 - 15**2)/(2 * 24), -3),  # F053
    (4 * 1**2 + 6 * 2**2, 28),  # F054
    (1.5 * 6, 9),  # F055
    (95 * (2**2 - 4**2) / 2, -570),  # F056
    ((2400 - 600) / 1200, 1.5),  # F057
    (round(850 * 2 * cos(radians(30)) / 1000, 2), 1.47),  # F058
    ((36 / 3.6)**2 / 25, 4),  # F059
    ((600 - 50) / 50, 11),  # F060
]
