from math import cos, hypot, pi, radians, sin

Q = [
    ('A trapezoidal panel has parallel sides 14 and 22 inches long, 10 inches apart. What is its area?', '180 square inches', ['160 square inches', '220 square inches', '360 square inches'], 'The area of a trapezoid is the average length of the parallel bases times the perpendicular height. Average 14 and 22 to get 18, then multiply by 10.', 'F121 FAA-H-8083-30B p. 3-19'),
    ('A circular inspection cover has an 8-inch diameter. What is its area to the nearest square inch?', '50 square inches', ['25 square inches', '101 square inches', '201 square inches'], "A circle's area equals pi times the square of its radius. The radius is 4 inches, so 16 times pi rounds to 50.", 'F122 FAA-H-8083-30B p. 3-19'),
    ('A wing spans 32 feet and has a mean geometric chord of 4.5 feet. What is its planform area?', '144 square feet', ['128 square feet', '72 square feet', '288 square feet'], "For area, use the wing's average width from leading edge to trailing edge. Multiply the span by that width to get 32 x 4.5 = 144 square feet.", 'F123 FAA-H-8083-30B pp. 3-19 to 3-21'),
    ('An elliptical access hole measures 10 by 6 inches across its axes. What area is removed, approximately?', '47 square inches', ['94 square inches', '60 square inches', '188 square inches'], 'The area of an ellipse is pi times the two semi-axis lengths. The semi-axes are 5 and 3 inches, so the opening covers 15 times pi.', 'F124 FAA-H-8083-30B p. 3-19'),
    ('A triangular doubler has a base of 16 inches and a perpendicular height of 7 inches. What is its area?', '56 square inches', ['112 square inches', '49 square inches', '28 square inches'], 'Multiply the base by the perpendicular height and divide by 2. The full product of 112 square inches would cover two such triangles.', 'F125 FAA-H-8083-30B p. 3-19'),
    ('A round duct has a 9-inch outside diameter. How far around is it to the nearest tenth of an inch?', '28.3 inches', ['14.1 inches', '56.5 inches', '63.6 inches'], 'The circumference of a circular band equals pi times its diameter. Nine times pi rounds to 28.3 inches.', 'F126 FAA-H-8083-30B p. 3-13'),
    ('A cylindrical reservoir has an internal radius of 3 inches and depth of 8 inches. What is its approximate volume?', '226 cubic inches', ['113 cubic inches', '452 cubic inches', '905 cubic inches'], 'Multiply the circular base area by the depth. The volume is pi x 3 x 3 x 8, about 226 cubic inches.', 'F127 FAA-H-8083-30B p. 3-21'),
    ('A spherical float 6 inches in diameter is fully submerged. How much water does it displace to the nearest cubic inch?', '113 cubic inches', ['57 cubic inches', '226 cubic inches', '905 cubic inches'], "A sphere's volume is four thirds of pi times its radius cubed. Use radius 3 inches. Four thirds times pi times 27 is about 113.", 'F128 FAA-H-8083-30B p. 3-23'),
    ('A 20-inch brace rises 30 degrees above horizontal. What is the vertical rise?', '10 inches', ['17.3 inches', '11.5 inches', '40 inches'], 'Use sine to find the side opposite the angle. The rise is 20 x sin(30 degrees) = 20 x 0.5 = 10 inches.', 'F129 FAA-H-8083-30B p. 3-23'),
    ('A 24-inch strut makes 60 degrees with the floor. What is the horizontal distance between its ends?', '12 inches', ['20.8 inches', '41.6 inches', '48 inches'], 'The horizontal distance is adjacent to the angle, so use cosine. The distance is 24 x cos(60 degrees) = 24 x 0.5 = 12 inches.', 'F130 FAA-H-8083-30B p. 3-23'),
    ('A ramp rises 3 feet over 12 horizontal feet. What is the tangent of its angle above horizontal?', '0.25', ['0.20', '0.75', '4.00'], 'Divide the opposite leg by the adjacent leg. The tangent is 3/12 = 0.25, while reversing the ratio gives 4.', 'F131 FAA-H-8083-30B p. 3-23'),
    ('A drawing calls for clearance of 4 x 10^-3 inch. Which decimal belongs on the worksheet?', '0.004 inch', ['0.040 inch', '0.0004 inch', '0.400 inch'], 'A power of -3 means divide by 1,000. Moving the decimal three places left turns 4 into 0.004.', 'F132 FAA-H-8083-30B p. 3-12'),
    ('A cylinder encloses 72 cubic inches at bottom dead center and 9 at top. What is its compression ratio?', '8 to 1', ['7 to 1', '9 to 1', '6 to 1'], 'Compression ratio compares cylinder volume at bottom dead center to volume at top dead center. Divide 72 by 9. Using swept volume alone would give 7.', 'F133 FAA-H-8083-30B p. 3-7'),
    ('A spool holds 240 feet of wire. If a job uses 15%, how much remains?', '204 feet', ['36 feet', '225 feet', '276 feet'], 'The job uses 0.15 x 240 = 36 feet. Subtract that amount from 240 to get the 204 feet left.', 'F134 FAA-H-8083-30B p. 3-10'),
    ('A parallelogram has a 12-inch base, 10-inch sloping side and 8-inch altitude. How much sheet does it require?', '96 square inches', ['120 square inches', '80 square inches', '48 square inches'], 'Use the perpendicular height, not the sloping side. The area is 12 x 8 = 96 square inches.', 'F135 FAA-H-8083-30B p. 3-19'),
    ('What diagonal brace length spans a rectangular frame measuring 9 by 12 inches?', '15 inches', ['18 inches', '21 inches', '24 inches'], 'For a right triangle the square of the hypotenuse equals the sum of the squares of the legs. The sum of 81 and 144 is 225, whose square root is 15.', 'F136 FAA-H-8083-30B p. 3-23'),
]

# Verify each calculated answer against the key above.
CHECKS = [
    (f'{(14 + 22) / 2 * 10:.0f} square inches', Q[0][1]),
    (f'{round(pi * (8 / 2)**2):.0f} square inches', Q[1][1]),
    (f'{32 * 4.5:.0f} square feet', Q[2][1]),
    (f'{round(pi * (10 / 2) * (6 / 2)):.0f} square inches', Q[3][1]),
    (f'{16 * 7 / 2:.0f} square inches', Q[4][1]),
    (f'{round(pi * 9, 1):.1f} inches', Q[5][1]),
    (f'{round(pi * 3**2 * 8):.0f} cubic inches', Q[6][1]),
    (f'{round(4 / 3 * pi * (6 / 2)**3):.0f} cubic inches', Q[7][1]),
    (f'{round(20 * sin(radians(30))):.0f} inches', Q[8][1]),
    (f'{round(24 * cos(radians(60))):.0f} inches', Q[9][1]),
    (f'{3 / 12:.2f}', Q[10][1]),
    (f'{4 * 10**-3:.3f} inch', Q[11][1]),
    (f'{72 / 9:.0f} to 1', Q[12][1]),
    (f'{240 * (1 - 0.15):.0f} feet', Q[13][1]),
    (f'{12 * 8:.0f} square inches', Q[14][1]),
    (f'{hypot(9, 12):.0f} inches', Q[15][1]),
]
