import math

Q = [
    ('From one station, horizontal ties of 56 m and 84 m diverge by 60°. How far apart are their endpoints?', '74.08 meters', ['100.96 meters', '122.05 meters', '48.50 meters'], 'The included angle calls for the cosine law. Taking the square root of 56² + 84² - 2 × 56 × 84 × cos(60°) gives 74.08 m.', 'F181 NIST DLMF 4.42.5'),
    ('Three equal-weight shots average 19.42 m. Five more at the same weight average 19.50 m. What is the combined mean?', '19.47 meters', ['19.46 meters', '19.45 meters', '19.48 meters'], 'Weight each batch mean by its observation count. Dividing 3 × 19.42 + 5 × 19.50 by eight gives 19.47 m.', 'F182 NIST e-Handbook 1.3.5.1, mean regrouped by batch'),
    ('Uncorrelated elevations have standard uncertainties 6 and 8 mm. What standard uncertainty applies to their difference?', '10 millimeters', ['14 millimeters', '2 millimeters', '7 millimeters'], 'The negative coefficient on the second elevation is squared in propagation. Add the variances and take √(36 + 64) = 10 mm.', 'F183 NIST Combining uncertainty components, simplified linear form'),
    ('Repeated EDM lengths agree within 1 mm but conflict with another instrument. Which check tests for shared scale bias?', 'Compare with a calibrated baseline', ['Increase the repeat count on this line', 'Compute the median of the readings', 'Inspect the spread around the mean'], 'Agreement among repeats measures consistency. An independent known length can reveal a common scale error that leaves the spread small.', 'F184 CDOT 2.2.3, calibrated baseline, and 2.3.5, cumulative errors'),
    ('Baseline AB measures 250 m in plane triangle ABC. Angles A and B are 42° and 78°. What is BC?', '193.16 meters', ['323.56 meters', '170.99 meters', '282.37 meters'], 'Angle C is 60°. Side BC lies opposite 42°, so its length is 250 sin(42°) / sin(60°) = 193.16 m.', 'F185 NIST DLMF 4.42.4, planar triangle'),
    ('Horizontal boundary lengths are 13, 14 and 15 ft. What area does the triangular parcel enclose?', '84 square feet', ['77 square feet', '80 square feet', '87 square feet'], "The semiperimeter is 21 ft. Heron's formula gives √(21 × 8 × 7 × 6) = 84 square feet.", 'F186 NIST DLMF 4.42.7, semiperimeter form'),
    ('Signed stake offsets in millimeters are +9, -6, +3, -2, +5 and -8. What is their median?', '+0.5 millimeters', ['-0.5 millimeters', '+1.5 millimeters', '-1.5 millimeters'], 'Sorting gives -8, -6, -2, +3, +5 and +9. Average the central pair, -2 and +3, to get +0.5 mm.', 'F187 NIST e-Handbook 1.3.5.1, median'),
    ('Two elevations share the same uncertain datum offset of standard uncertainty 7 mm. What does that component contribute to their difference?', '0 millimeters', ['7 millimeters', '9.9 millimeters', '14 millimeters'], 'The very same offset enters both elevations with opposite signs in the difference. Its contribution cancels, whereas 9.9 mm would describe two independent 7 mm contributions.', 'F188 NIST Combining uncertainty components, equation 6 and linear form'),
    ('Neighboring control marks agree closely but shift together relative to the datum. Which accuracy measure reveals that shift?', 'Network accuracy', ['Local accuracy', 'Repeatability of baselines', 'Precision of interior angles'], 'Network accuracy refers positions to the datum. The shift can cancel in comparisons between adjacent marks, leaving local accuracy looking good.', 'F189 WSDOT 7-02, Local Accuracy and Network Accuracy'),
    ('Five repeated readings have squared deviations from their mean totaling 72 mm². What is the sample variance?', '18 square millimeters', ['14.4 square millimeters', '36 square millimeters', '16 square millimeters'], 'Sample variance uses one fewer degree of freedom than the observation count. Divide 72 by four to get 18 mm².', 'F190 NIST e-Handbook 1.3.5.6, variance'),
    ('Rotate vector (8, 6) m counterclockwise 30° about the origin, with x right and y up. What is its new x component?', '+3.93 meters', ['+9.93 meters', '+9.20 meters', '-1.20 meters'], 'Project both original components onto the horizontal after rotation. The new value is 8 cos(30°) - 6 sin(30°) = 3.93 m.', 'F191 NIST DLMF 4.21.3 and 4.42.1-2, projection of a rotated vector'),
    ('Normal errors have mean +2 mm and standard deviation 4 mm. What z-score corresponds to -6 mm?', '-2.00', ['-1.50', '+1.50', '+2.00'], 'The limit lies 8 mm below the mean. Divide that signed deviation by 4 mm to get -2.00.', 'F192 NIST e-Handbook 1.3.6.7.1, standardization'),
    ('Independent rectangle sides have relative standard uncertainties of 0.3% and 0.4%. What first-order relative uncertainty applies to area?', '0.50 percent', ['0.70 percent', '0.35 percent', '0.10 percent'], 'For the product of independent lengths, combine their relative uncertainties in quadrature. The square root of 0.3² + 0.4² gives 0.50% in percentage units.', 'F193 NIST Combining uncertainty components, simplified product form'),
    ('Adjacent horizontal angles total 359°59′43″ around a station. The allowed closure is 12″. What is the result?', 'Outside by 5″', ['Inside by 5″', 'Outside by 17″', 'Inside by 17″'], 'The observed turn falls 17 seconds short of 360°. That discrepancy exceeds the tolerance by 17 - 12 = 5 seconds.', 'F194 CDOT 2.3.11 and 2.3.12, check 4'),
    ('Nine independent readings each have 12 mm standard uncertainty. What is the standard uncertainty of their arithmetic mean?', '4.00 millimeters', ['1.33 millimeters', '12.00 millimeters', '36.00 millimeters'], 'Averaging independent observations reduces standard uncertainty by the square root of their count. Divide 12 by √9 to obtain 4 mm.', 'F195 NIST Combining uncertainty components, linear form with coefficients 1/n'),
    ('Two spherical arcs of 30° and 60° meet at 90°. What angular length closes the spherical triangle?', '64.34 degrees', ['67.08 degrees', '90.00 degrees', '41.41 degrees'], 'The included angle makes the second term of the spherical cosine law zero. Taking arccos of cos(30°) cos(60°) gives 64.34°.', 'F196 NIST DLMF 4.42.8, spherical triangle'),
    ('An ordinary least squares calibration has slope 1.002. Mean input is 50.00 m and mean output is 50.04 m. What fitted intercept follows?', '-0.06 meters', ['+0.06 meters', '+0.04 meters', '-0.04 meters'], 'The fitted line passes through the two sample means. Subtract 1.002 × 50.00 from 50.04 to obtain the intercept of -0.06 m.', 'F197 NIST e-Handbook 4.4.3.1, straight line intercept estimator'),
    ('Six consecutive lengths each carry a +3 mm additive bias. How does it affect their same-direction total?', 'Overstates by 18 mm', ['Understates by 18 mm', 'Overstates by 7.35 mm', 'Understates by 7.35 mm'], 'The bias has the same sign on all six lengths and adds directly. A square-root rule would model independent random effects instead.', 'F198 CDOT 2.3.5 and 2.3.6, cumulative error'),
    ('An OPUS static solution gives ellipsoid heights of 124.018, 124.041 and 124.026 m from three baselines. What peak-to-peak range applies?', '23 millimeters', ['15 millimeters', '8 millimeters', '11.5 millimeters'], 'Use the largest coordinate minus the smallest. The 0.023 m spread can include errors in base station coordinates as well as the observations.', 'F199 NGS OPUS, static accuracy estimates'),
    ('OPUS reports static overall phase RMS of 0.018 and rapid-static normalized phase RMS of 0.012. Which pair uses millimeters for any dimensional value?', '18 mm, then 0.012 unitless', ['0.018 unitless, then 12 mm', '18 mm, then 12 mm', '0.018 unitless, then 0.012 unitless'], 'The static RMS is in meters, so 0.018 m equals 18 mm. Rapid-static RMS is a normalized statistic and keeps its unitless value of 0.012.', 'F200 NGS OPUS Solution Formats, overall phase RMS'),
]

CHECKS = [
    (.018*1000,18),  # F200
    (round(math.sqrt(56**2+84**2-2*56*84*math.cos(math.pi/3)),2),74.08),  # F181
    (round((3*19.42+5*19.50)/8,2),19.47),  # F182
    (math.hypot(6,8),10),  # F183
    (round(250*math.sin(math.radians(42))/math.sin(math.radians(180-42-78)),2),193.16),  # F185
    (math.sqrt(21*(21-13)*(21-14)*(21-15)),84),  # F186
    (sum(sorted([9,-6,3,-2,5,-8])[2:4])/2,.5),  # F187
    (7-7,0),  # F188
    (72/(5-1),18),  # F190
    (round(8*math.cos(math.pi/6)-6*math.sin(math.pi/6),2),3.93),  # F191
    ((-6-2)/4,-2),  # F192
    (math.hypot(.3,.4),.5),  # F193
    (360*3600-(359*3600+59*60+43)-12,5),  # F194
    (12/math.sqrt(9),4),  # F195
    (round(math.degrees(math.acos(math.cos(math.pi/6)*math.cos(math.pi/3)+math.sin(math.pi/6)*math.sin(math.pi/3)*math.cos(math.pi/2))),2),64.34),  # F196
    (round(50.04-1.002*50,2),-.06),  # F197
    (6*3,18),  # F198
    (round((124.041-124.018)*1000),23),  # F199
]
