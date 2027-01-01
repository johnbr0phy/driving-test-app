Q = [
    # Form 1
    ("Sheet flow takes 5 minutes, then runoff follows an 840 ft swale at 2 ft/s. The site has 4 acres at C = 0.90 and 6 at 0.40. Intensity is 6.6, 5.2 and 4.3 in/hr at 5, 10 and 15 minutes. Interpolating linearly, what is the peak flow?",
     "29.0 cfs",
     ["25.8 cfs", "31.5 cfs", "39.6 cfs"],
     "Swale time is 840/2 = 420 s, or 7 minutes, so the total is 12 minutes. Interpolation gives 5.2 − 0.4 × 0.9 = 4.84 in/hr. The weighted C is (3.6 + 2.4)/10 = 0.60. Peak flow is 0.60 × 4.84 × 10 = 29.0 cfs.",
     "F125 hydr 4.2.2 equation 4.1, F126 hydr 4.2.2.1 and F127 hydr 4.2.2.3"),
    ("A 6-ft-wide rectangular channel runs 2 ft deep. What's its hydraulic radius?",
     "1.20 ft",
     ["0.75 ft", "1.50 ft", "2.00 ft"],
     "Flow area is 12 ft². The wetted perimeter includes the bottom and two sides for 10 ft. Exclude the water surface and divide 12 by 10.",
     "F129 hydr 4.2.2.3, Manning equation"),
    ("A grate captures 3.6 of 4.8 cfs in a gutter. What's interception efficiency?",
     "75%",
     ["25%", "60%", "80%"],
     "Divide intercepted flow by total approach flow. The ratio 3.6/4.8 equals 0.75, leaving one quarter to bypass the grate.",
     "F133 hydr 7, equation 7.1"),
    # Form 2
    ("Three paved acres have C = 0.90 and seven landscaped acres 0.30. Composite coefficient?",
     "0.48",
     ["0.42", "0.60", "0.72"],
     "Weight each coefficient by area. The weighted sum is 3 × 0.90 + 7 × 0.30 = 4.8. Divide by 10 acres.",
     "F126 hydr 4.2.2.1"),
    ("A storm drain must carry 19 cfs flowing just full on a 0.5% slope with n = 0.013. Pipe is stocked in 3-inch diameter steps. What is the smallest adequate inside diameter?",
     "27 in",
     ["21 in", "24 in", "30 in"],
     "Hydraulic radius is one quarter of the diameter. A 24-inch pipe carries (1.49/0.013) × 3.14 × 0.50^(2/3) × 0.005^(1/2), or about 16 cfs, which is too little. A 27-inch pipe carries about 22 cfs. Using half the diameter wrongly passes 24 inches.",
     "F130 hydr 4.2.2.3, circular pipe"),
    ("An inlet captures 5.2 of 7 cfs. Another 0.9 joins downstream. What reaches the next inlet?",
     "2.7 cfs",
     ["0.9 cfs", "1.8 cfs", "6.1 cfs"],
     "The first inlet passes 7.0 − 5.2 = 1.8 cfs downstream. Add the intervening 0.9 cfs to get 2.7 cfs.",
     "F134 hydr 7, equation 7.2"),
    # Form 3
    ("Sheet flow takes 5 minutes, then a swale takes 8 and a culvert 4. Total travel time along this path?",
     "17 min",
     ["8 min", "12 min", "13 min"],
     "The segments are in series, so the same runoff crosses all three. Add 5, 8 and 4 minutes to obtain 17 minutes.",
     "F127 hydr 4.2.2.3"),
    ("Uniform velocity is 2 ft/s at 0.25% slope. With unchanged hydraulic radius and roughness, what velocity corresponds to 1%?",
     "4 ft/s",
     ["2.5 ft/s", "6 ft/s", "8 ft/s"],
     "Manning velocity varies with the square root of slope. The slope increases fourfold, so velocity doubles.",
     "F131 hydr 4.2.2.3, Manning equation"),
    ("A 24-inch storm drain flows full at 22 cfs. The energy grade line is at 102.50 ft upstream and falls at 0.8% for 300 ft to a manhole with a 101.00 ft rim. Before any manhole losses, how far below the rim is the hydraulic grade line?",
     "1.7 ft",
     ["0.1 ft", "0.9 ft", "2.4 ft"],
     "Friction takes 0.008 × 300 = 2.4 ft, leaving the energy grade at 100.10 ft. Velocity is 22/3.14 = 7.0 ft/s, so velocity head is 7.0²/64.4 = 0.76 ft. The hydraulic grade is 99.34 ft, about 1.7 ft below the rim.",
     "F135 hydr 9.1.4"),
    # Form 4
    ("A trapezoidal ditch has a 2 ft bottom and 2H:1V sides, with flow 1.5 ft deep. It runs 1,250 ft at a 0.6% slope with n = 0.030. How long does uniform flow take to travel its length?",
     "6.0 min",
     ["4.1 min", "7.6 min", "8.9 min"],
     "Flow area is 7.5 ft² and wetted perimeter is 8.71 ft, so hydraulic radius is 0.861 ft. Velocity is (1.49/0.030) × 0.861^(2/3) × 0.006^(1/2) = 3.5 ft/s. The trip takes about 360 s, or 6.0 minutes. Using the 1.5 ft depth as the radius gives 4.1 minutes.",
     "F128 hydr 4.2.2.3, velocity method, and F129 hydr 4.2.2.3"),
    ("A channel lining reduces Manning n from 0.030 to 0.020. At fixed hydraulic radius and slope, how does velocity change?",
     "Increases 50%",
     ["Decreases 33%", "Increases 33%", "Decreases 50%"],
     "Velocity is inversely proportional to n. The new velocity is 0.030/0.020 = 1.5 times the old value.",
     "F132 hydr 4.2.2.3, Manning equation"),
    ("A pond's normal outlet may plug with debris. Which feature carries emergency overflow?",
     "An auxiliary spillway",
     ["A larger outlet screen", "A deeper sediment forebay", "A lower normal pool"],
     "An auxiliary spillway passes high water by a second route. A screen or forebay can reduce clogging risk but cannot discharge through a blocked outlet.",
     "F136 hydr 10, outlet provisions"),
]

import math

CHECKS = [
    (round((4*0.9+6*0.4)*(5.2-(5+840/2/60-10)/5*0.9), 3), 29.04),  # HYD-001
    (round(next(d for d in range(12,60,3) if 1.486/0.013*math.pi*(d/12)**2/4*(d/48)**(2/3)*0.005**.5>=19), 6), 27),  # HYD-005
    (round(101-(102.5-0.008*300-(22/math.pi)**2/64.4), 3), 1.661),  # HYD-009
    (round(1250/(1.486/0.030*(7.5/(2+3*5**.5))**(2/3)*0.006**.5)/60, 2), 6.0),  # HYD-010
]
