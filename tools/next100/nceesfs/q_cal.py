import math

Q = [
    ('A 90 m horizontal tie bears S 30° E. What are its signed east and north increments?', 'E +45.00 m, N -77.94 m', ['E +77.94 m, N -45.00 m', 'E -45.00 m, N +77.94 m', 'E -77.94 m, N +45.00 m'], 'Measure the angle from south. Easting increases by 90 sin(30°), while northing decreases by 90 cos(30°).', 'F125 NIST DLMF 4.42.1-2 and BLM 9-69, latitude and departure signs'),
    ('Six interior angles on a closed plane traverse total 719°59′36″. What angular misclosure does this indicate?', '24″ deficiency', ['24″ excess', '36″ deficiency', '36″ excess'], 'Six interior angles should total (6 - 2) × 180° = 720°. The observed sum falls 24 seconds short, giving a negative misclosure.', 'F126 CDOT 2.3.12, mathematical check 6'),
    ('A benchmark is at 82.400 m. Upright rods read 1.735 m back and 2.180 m ahead. What is the turning point elevation?', '81.955 m', ['82.845 m', '84.135 m', '86.315 m'], 'Adding the backsight puts the line of sight at 84.135 m. Subtract the foresight to reach the turning point at 81.955 m.', 'F127 CDOT 2.3.12, check 8 and Geodesy for the Layman, figure 14 geometry'),
    ('A 3,000 ft² triangular parcel has an 80 ft horizontal side. What adjoining length encloses a 30° angle with it?', '150 feet', ['75 feet', '86.60 feet', '129.90 feet'], 'Area equals half the product of the adjoining lengths and the sine of their included angle. Divide twice 3,000 by 80 sin(30°) to recover 150 ft.', 'F128 NIST DLMF 4.42.7'),
    ('A circular ramp turns 60° at radius 180 ft. How far is the PC from the PI?', '103.92 ft', ['155.88 ft', '188.50 ft', '311.77 ft'], 'The radius and tangent form a right triangle with a half-angle of 30° at the center. The tangent length is 180 tan(30°), or 103.92 ft.', 'F129 WSDOT 11, figure 11-1 and p. 11-3, Calculate T'),
    ('A single parabolic road profile connects +4% to +1%. How does elevation change with increasing station?', 'Rises at a decreasing rate', ['Rises at an increasing rate', 'Peaks near the midpoint', 'Falls at a decreasing rate'], 'Grade decreases uniformly but remains positive along the entire curve. An interior peak would require a zero grade followed by a negative grade.', 'F130 WSDOT 11, pp. 11-18 to 11-20, parabolic grade and sign'),
    ('A WSDOT stockpile covers a sloping pad. Above one plane the top encloses 860 m³ and the original pad encloses 140 m³ over that footprint. What volume is payable?', '720 m³', ['860 m³', '1,000 m³', '500 m³'], 'The measured top includes the volume under the sloping pad. Subtract the original surface volume over the same area to isolate the 720 m³ of material.', 'F131 WSDOT 15-05.1, Stockpiling'),
    ('A Calc formula copies down and across. Which product lets B5 move while fixing the scale in H2?', '=B5*$H$2', ['=$B5*H$2', '=B$5*$H2', '=$B$5*H2'], 'Both coordinates of H2 must stay fixed as the formula moves. Leaving B5 relative lets its row and column follow the copy.', 'F132 LibreOffice Calc, Absolute Addressing and When to Use Relative and Absolute References'),
    ('A sewer invert drops 1.8 ft in 240 horizontal feet. What is the signed grade downstream?', '0.75% downhill', ['0.75% uphill', '1.33% downhill', '1.33% uphill'], 'The elevation change is negative downstream. Dividing -1.8 by 240 and multiplying by 100 gives -0.75%.', 'F133 WSDOT 11, p. 11-18, Profile Grade definition and sign'),
    ('A plane grid shows hubs at (125, 315) and (210, 434) m. What is their horizontal separation?', '146.24 m', ['120.21 m', '138.22 m', '168.29 m'], 'The component differences are 85 m and 119 m. The square root of 85² + 119² gives 146.24 m.', 'F134 CDOT 2.3.12, check 7 applied to coordinate legs'),
    ('A traverse ends 18 mm west and 7 mm north of control. Which total correction closes it?', '18 mm east, 7 mm south', ['18 mm east, 7 mm north', '18 mm west, 7 mm south', '18 mm west, 7 mm north'], 'Closure requires a displacement from the computed position back to the known mark. Reverse both components of the endpoint error.', 'F135 BLM chapter VII, p. 176, meander adjustment beside figure 7-9'),
    ('A WSDOT crew levels a second-order section 2.25 km out and 2.56 km back. Using the shorter one-way distance in kilometers for D, what misclosure does 8√D mm allow?', '12.0 mm', ['12.8 mm', '17.5 mm', '18.0 mm'], 'The WSDOT section check uses the shorter one-way distance. The limit is 8 × √2.25 = 12 mm, even though the return followed a longer route.', 'F136 WSDOT 10-04, figure 10-1, maximum section misclosure and note 2'),
    ('Four trial calibrations fit one model to identical observations. Which residuals in millimeters minimize ordinary least squares?', '+2, -2, +2, -2', ['+3, -3, 0, 0', '+4, -1, -1, -2', '+1, +1, +1, -5'], 'Squaring and adding the four residuals gives 16 for the four magnitudes of 2 mm. The closest competing set totals 18 even though both signed sums vanish.', 'F137 NIST e-Handbook 4.4.3.1, least squares criterion'),
    ('A 300 ft radius curve turns 36° from PC 14+50.00. With continuous 100 ft stationing, where is PT?', 'Station 16+38.50', ['Station 16+35.41', 'Station 15+47.48', 'Station 16+44.95'], 'The curve covers one tenth of a circumference, or 60π ft. Add that arc to 1,450 ft and round at the end to get 16+38.50.', 'F138 WSDOT 11, pp. 11-3 and 11-4, stationing and L'),
    ('A 200 m parabolic crest joins +3% to -1%. At 60 m from the start, how far below the entering tangent is the profile?', '0.36 m', ['0.09 m', '0.18 m', '0.27 m'], 'The magnitude of the grade change is 4 percentage points. The tangent offset is 4 × 60² / (200 × 200) = 0.36 m downward.', 'F139 WSDOT 11, pp. 11-19 and 11-20, figure 11-7 and crest equation'),
    ('Cut areas at 0, 20 and 50 m are 8, 14 and 10 m². With linear change between stations, what volume results?', '580 m³', ['550 m³', '560 m³', '600 m³'], 'Weight each mean area by its own interval. The first 20 m contributes 220 m³ and the next 30 m contributes 360 m³.', 'F140 MnDOT 5-4, cross sections and volume, plus stated linear-area premise'),
    ('Calc cell D4 holds 30 decimal degrees. Which formula computes the sine of that angle?', '=SIN(RADIANS(D4))', ['=RADIANS(SIN(D4))', '=SIN(DEGREES(D4))', '=DEGREES(SIN(D4))'], 'Calc expects a radian argument for SIN. Convert D4 inside the function so the trigonometric operation receives the correct angle.', 'F141 LibreOffice Calc mathematical functions, RADIANS and SIN'),
    ('The profile grade point lies 3 m right of centerline and has elevation 98.20 m. Crossfall is 2% down to the right. What is the elevation 11 m right of centerline?', '98.04 m', ['97.98 m', '98.36 m', '97.92 m'], 'The stake is 11 - 3 = 8 m beyond the grade point. The 2% fall lowers the elevation by 0.16 m, giving 98.20 - 0.16 = 98.04 m.', 'F142 WSDOT 11, p. 11-19, grade reference point'),
    ('A tie runs 42 ft west and 56 ft north. Which quadrant bearing describes the tie?', 'N 36.87° W', ['N 53.13° W', 'S 36.87° E', 'S 53.13° E'], 'Use the north leg as the adjacent side. The angle west of north is arctan(42/56), or 36.87°.', 'F143 NIST DLMF 4.42.3 and BLM 9-69, latitude and departure signs'),
    ('A 720 m traverse needs +36 mm departure correction. What compass-rule share reaches a 160 m leg?', '8 mm eastward', ['16 mm eastward', '8 mm westward', '16 mm westward'], 'This leg accounts for 160/720 of the perimeter. Its correction is that fraction of the signed total, or +8 mm.', 'F144 BLM 9-69, compass rule'),
    ('A 3 km level section closes 15 mm high. What linear correction applies 1.2 km from the start?', 'Lower by 6 mm', ['Raise by 6 mm', 'Lower by 9 mm', 'Raise by 9 mm'], 'The correction reaches -15 mm at the end. At 1.2/3 of the distance it reaches -6 mm.', 'F145 WSDOT 10-03.5, single section'),
    ('Independent residuals of +3 and -2 mm carry weights 2 and 5 respectively. What is their weighted sum of squares?', '38 mm²', ['13 mm²', '26 mm²', '136 mm²'], 'Each weight multiplies a squared residual. The terms are 2 × 9 and 5 × 4, giving 38 mm².', 'F146 NIST e-Handbook 4.4.3.2, weighted criterion'),
    ('A balanced traverse course has double meridian distance 52 ft and departure -18 ft. The next departure is +7 ft. What is the next double meridian distance?', '41 ft', ['27 ft', '59 ft', '63 ft'], 'Carry forward the preceding double meridian distance and add both signed departures. The result is 52 - 18 + 7 = 41 ft.', 'F147 BLM 9-69, DMD rule 2'),
    ('Two stakes subtend 48° at the center of a 75 m radius circular arc. What straight distance separates them?', '61.01 m', ['62.83 m', '55.74 m', '111.47 m'], 'Bisecting the chord gives a right triangle with a 24° central angle. Twice 75 sin(24°) gives 61.01 m, whereas 62.83 m follows the arc.', 'F148 WSDOT 11, pp. 11-4 and 11-6, chord and deflection'),
    ('A 240 m parabolic sag joins -2% to +4%. How far from the beginning is its low point?', '80 m from BVC', ['120 m from BVC', '160 m from BVC', '60 m from BVC'], 'Grade gains six percentage points along the curve. Reaching zero uses two of those six, or one third of 240 m.', 'F149 WSDOT 11, pp. 11-19 and 11-20, derivative of the parabolic offset'),
    ('Original elevations are uniformly 0.08 m high. The 3,600 m² footprint remains in cut after correction. How should excavation volume change?', 'Decrease by 288 m³', ['Increase by 288 m³', 'Decrease by 144 m³', 'Increase by 144 m³'], 'The original model overstates cut depth across the entire footprint. Remove the uniform excess volume of 3,600 × 0.08 = 288 m³.', 'F150 MnDOT 4-8.01 and 5-4.0203, difference of surfaces'),
    ('An EDM measures 208 m along a straight 12% grade. What horizontal run belongs on plan?', '206.52 m', ['208.00 m', '209.49 m', '203.45 m'], 'The vertical leg is 0.12 times the horizontal run. Dividing the measured slope length by √(1 + 0.12²) gives 206.52 m.', 'F151 WSDOT 11, Profile Grade and CDOT 2.3.12 check 7'),
    ('Along a straight boundary in meters from (120, 340) to (200, 280), which (E, N) coordinates mark 30% of the distance from the start?', '(144, 322)', ['(176, 298)', '(136, 328)', '(184, 292)'], 'The full change is +80 east and -60 north. Add 30% of that change, or (+24, -18), to the starting point.', 'F152 NIST DLMF 4.42.1-2, equal direction component ratios'),
    ('Eight federal meander legs total 1.6 km. The tape overreads 30 mm/km. What total correction precedes compass-rule balancing?', 'Shorten by 48 mm', ['Lengthen by 48 mm', 'Shorten by 6 mm', 'Lengthen by 6 mm'], 'Remove the repeatable bias before balancing random misclosure. The overreading is 30 × 1.6 = 48 mm across the full traverse. Dividing by eight would give the average per leg.', 'F153 BLM chapter VII, adjustment by figure 7-9 and CDOT 2.3.5'),
    ('A WSDOT second-order three-wire set reads 1.206, 1.309 and 1.406 m. The middle reading must agree with the mean of all three within 1 mm. What follows?', 'Resolve a 2 mm discrepancy', ['Accept a 1 mm discrepancy', 'Resolve a 3 mm discrepancy', 'Accept exact agreement'], 'The three readings average 1.307 m. The middle exceeds that mean by 2 mm, beyond the stated limit, so resolve the reading before moving.', 'F154 WSDOT 10-04.3, Rod Readings'),
    ('An unweighted full-rank fit estimates three parameters from 12 independent shots. Residual squares total 81 mm². What is the residual standard deviation?', '3.00 mm', ['2.60 mm', '9.00 mm', '2.71 mm'], 'Estimating three parameters leaves nine degrees of freedom. Take the square root of 81/9 to obtain 3.00 mm.', 'F155 NIST e-Handbook 4.4.3.1, residual standard deviation'),
    ('Latitude times double-meridian-distance products total +208 and -74 square chains on a balanced parcel. What acreage results?', '6.7 acres', ['13.4 acres', '14.1 acres', '28.2 acres'], 'Combine signs first to get 134 square chains of double area. Halve that, then divide by ten square chains per acre.', 'F156 BLM 9-69, area products and chain conversion'),
    ('A stake lies 40% along a simple 65° right curve. What deflection from the forward PC tangent reaches it?', '13° to the right', ['26° to the right', '13° to the left', '26° to the left'], 'The intercepted arc spans 40% of 65°, or 26°. Deflect half that angle toward the inside of the right curve.', 'F157 WSDOT 11, p. 11-4, deflection from tangent'),
    ('A symmetric 360 ft vertical curve has VPI 27+80. With continuous 100 ft stationing, where is BVC?', 'Station 26+00', ['Station 24+20', 'Station 29+60', 'Station 31+40'], 'The beginning is half the horizontal length before the intersection. Subtracting 180 ft from 2,780 ft gives station 26+00.', 'F158 WSDOT 11, pp. 11-19 and 11-20, figures 11-7 through 11-9'),
    ('MnDOT lists 95 yd³ of rock in reach 1, including a 68 yd³ cut. Reach 2 adds 20 yd³ of rock and 40 yd³ of soil. What is the combined rock volume?', '115 yd³', ['183 yd³', '155 yd³', '88 yd³'], 'Add the rock in each reach to get 95 + 20 = 115 yd³. The first reach already includes the 68 yd³ cut, and soil belongs to a different category.', 'F159 MnDOT appendix A 4.0404, Earthwork Tabulations'),
    ('Calc B2 holds east change -8 and C2 north change +6. Which formula gives clockwise azimuth in degrees from north?', '=MOD(DEGREES(ATAN2(C2;B2))+360;360)', ['=MOD(DEGREES(ATAN2(B2;C2))+360;360)', '=MOD(360-DEGREES(ATAN2(C2;B2));360)', '=MOD(360-DEGREES(ATAN2(B2;C2));360)'], 'Calc takes the reference-axis component first, so supply the northing before the easting. The signed result is about -53.13° and normalizes to 306.87°.', 'F160 LibreOffice Calc mathematical functions, ATAN2 and DEGREES'),
]

CHECKS = [
    (round(-30*1.6),-48),  # F153
    ((round(90*math.sin(math.pi/6),2),round(-90*math.cos(math.pi/6),2)), (45,-77.94)),  # F125
    (719*3600+59*60+36-(6-2)*180*3600,-24),  # F126
    (round(82.4+1.735-2.18,3),81.955),  # F127
    (round(2*3000/(80*math.sin(math.radians(30))),2),150),  # F128
    (round(180*math.tan(math.radians(30)),2),103.92),  # F129
    (860-140,720),  # F131
    (100*(-1.8)/240,-.75),  # F133
    (round(math.hypot(210-125,434-315),2),146.24),  # F134
    (tuple(-i for i in (-18,7)),(18,-7)),  # F135
    (round(8*math.sqrt(min(2.25,2.56)),1),12.0),  # F136
    ([sum(v*v for v in row) for row in [[2,-2,2,-2],[3,-3,0,0],[4,-1,-1,-2],[1,1,1,-5]]],[16,18,22,28]),  # F137
    (round(1450+2*math.pi*300*36/360,2),1638.50),  # F138
    ((3-(-1))*60**2/(200*200),0.36),  # F139
    (20*(8+14)/2+30*(14+10)/2,580),  # F140
    (round(math.sin(math.radians(30)),5),.5),  # F141
    (round(98.20-(11-3)*.02,2),98.04),  # F142
    (round(math.degrees(math.atan(42/56)),2),36.87),  # F143
    (36*160/720,8),  # F144
    (round(-15*1.2/3),-6),  # F145
    (2*3**2+5*(-2)**2,38),  # F146
    (52-18+7,41),  # F147
    (round(2*75*math.sin(math.radians(48/2)),2),61.01),  # F148
    (240*2/(4+2),80),  # F149
    (3600*.08,288),  # F150
    (round(208/math.sqrt(1+.12**2),2),206.52),  # F151
    ((120+.30*(200-120),340+.30*(280-340)),(144,322)),  # F152
    (round(1000*(1.309-(1.206+1.309+1.406)/3)),2),  # F154
    (math.sqrt(81/(12-3)),3),  # F155
    (abs(208-74)/20,6.7),  # F156
    (.4*65/2,13),  # F157
    (2780-360/2,2600),  # F158
    (95+20,115),  # F159
    (round(math.degrees(math.atan2(-8,6))%360,2),306.87),  # F160
]
