"""Original FE Environmental practice problems. Source tags refer to facts.py."""

from math import radians, sqrt, tan

Q = [
    # Form 1
    (
        'A plume travels from (65, 140) to (170, 240) in meters. How far apart are those points?',
        '145 m',
        ['105 m', '180 m', '205 m'],
        'The coordinate changes are 105 m east and 100 m north. The diagonal is √(105² + 100²) = 145 m. Adding the legs gives the distance along two perpendicular streets.',
        'F001 [el6] Distance formula',
    ),
    ("Given flow Q = 2t L/min and concentration C = (9 - t) mg/L, what is d(QC)/dt at t = 3 minutes?",
     "+6 mg/min²",
     ["+12 mg/min²", "-6 mg/min²", "-12 mg/min²"],
     "Load is QC. At 3 minutes, both Q and C have numerical value 6. The product rule gives Q'C + QC' = 2(6) + 6(-1) = +6 mg/min². Using only the rising flow misses the falling concentration.",
     "F006 [el3] Product rule"),
    ("Runoff at 0, 10 and 20 minutes is 2, 8 and 5 m³/s. What volume does trapezoidal integration give?",
     "6,900 m³",
     ["4,200 m³", "6,000 m³", "6,300 m³"],
     "Each interval lasts 600 s. The first has mean flow (2 + 8)/2 = 5 m³/s and the second (8 + 5)/2 = 6.5 m³/s. Total volume is 600(5 + 6.5) = 6,900 m³, averaging 5.75 m³/s. Equal weighting of all three readings gives 6,000 m³.",
     "F013 [calnum] Trapezoidal rule, equation 3.11"),
    # Form 2
    (
        'A 126 m² rectangular filter bed is 5 m longer than wide. What is its width?',
        '9 m',
        ['7 m', '11 m', '14 m'],
        'With width w, the area gives w² + 5w - 126 = 0. The roots are (-5 ± √529)/2, or 9 and -14. Only 9 m is physically possible. The 14 m dimension is the length.',
        'F003 [el2] Quadratic formula',
    ),
    (
        'A basin level has derivative (t - 7)(t - 4). What happens at its stationary points?',
        'Local maximum at 4 and minimum at 7',
        ['Local minimum at 4 and maximum at 7', 'Local maxima at both 4 and 7', 'Local minima at both 4 and 7'],
        'The level changes from increasing to decreasing at 4, giving a local maximum. At 7 the change reverses, giving a local minimum. The product of the two factors has signs positive, negative and positive across the three intervals.',
        'F008 [calmax] First derivative test',
    ),
    ("Starting at h = 3 m, what does one Newton step give for a channel residual f(h) = h³ + h - 22?",
     "2.714 m",
     ["2.704 m", "2.889 m", "2.898 m"],
     "The residual at 3 is 27 + 3 - 22 = 8 and its derivative there is 3(3²) + 1 = 28. The update is 3 - 8/28 = 2.714 m. Omitting the linear term from the derivative gives 2.704 m.",
     "F012 [calnew] Equation 4.8"),
    # Form 3
    (
        'A sightline dips 8° toward an outfall 65 m horizontally away. What is the vertical drop?',
        '9.14 m',
        ['9.05 m', '8.00 m', '5.20 m'],
        'The horizontal leg is adjacent to the angle. The drop is 65 tan(8°) = 9.14 m. Using sine would treat 65 m as the sloping sight distance.',
        'F002 [el1] Right triangle trigonometry',
    ),
    (
        'Sediment arrives at (12 - 2t) kg/h. How much arrives between hours 1 and 4?',
        '21 kg',
        ['12 kg', '30 kg', '32 kg'],
        'An antiderivative is 12t - t². Its value is 32 kg at hour 4 and 11 kg at hour 1. The increment is 32 - 11 = 21 kg. Multiplying the initial rate by three ignores the decline.',
        'F009 [calft] Theorem 5.5',
    ),
    ("For M = ax²y + by² with constants a and b, what is ∂M/∂x?",
     "2axy",
     ["ax² + 2by", "2ax", "2axy + by²"],
     "Differentiate each term with respect to x. The coefficient ay stays fixed, so ayx² contributes 2axy and by² contributes zero. Adding 2by would treat y as though it also varied.",
     "F015 [calpart] Partial derivatives of two variables"),
    # Form 4
    (
        'Crews X and Y collect 34 drums/shift together. Two X shifts plus three Y shifts yield 89. What rates fit?',
        '13 and 21 drums per shift',
        ['15 and 19 drums per shift', '17 and 17 drums per shift', '21 and 13 drums per shift'],
        'Let x and y be the rates in order. From x + y = 34 and 2x + 3y = 89, subtract twice the first equation from the second to get y = 21. Then x = 13. Reversing the rates would give 81 drums.',
        'F004 [calb] Addition method',
    ),
    (
        'Clarifier diameter reads 1.5% high. What first-order error results in calculated circular plan area?',
        'Overstated by 3.0%',
        ['Overstated by 0.75%', 'Overstated by 1.5%', 'Overstated by 2.25%'],
        'For A = πD²/4 the differential is dA = (πD/2)dD. Dividing by A gives dA/A = 2 dD/D. The area error is twice the diameter error, or +3.0%.',
        'F010 [el4] Differentials',
    ),
    (
        'Pond depth y (m) follows dy/dt = 4 - y per hour. From 2 m, what do two 0.25-hour forward Euler steps give?',
        '2.875 m',
        ['2.500 m', '2.787 m', '3.000 m'],
        'The first slope is 4 - 2 = 2 m/h, giving 2.5 m after 0.25 h. The next slope is 4 - 2.5 = 1.5 m/h. Add 0.25(1.5) to reach 2.875 m. Keeping the first slope throughout gives 3 m.',
        "F011 [el5] Euler's method",
    ),
]

CHECKS = [
    (round(sqrt((170-65)**2+(240-140)**2)), 145),  # F001
    (2*(9-3)+2*3*(-1), 6),  # F006
    (((2+2*8+5)/4,600*((2+8)/2+(8+5)/2)), (5.75,6900)),  # F013
    ((-5+sqrt(5**2+4*126))/2, 9),  # F003
    (tuple((t-7)*(t-4) for t in (3,5,8)), (4,-2,4)),  # F008
    (round(3-(3**3+3-22)/(3*3**2+1),3), 2.714),  # F012
    (round(65*tan(radians(8)),2), 9.14),  # F002
    ((12*4-4**2)-(12*1-1), 21),  # F009
    ((34-(89-2*34),89-2*34), (13,21)),  # F004
    (2*1.5, 3.0),  # F010
    (2.5+0.25*(4-2.5), 2.875),  # F011
]
