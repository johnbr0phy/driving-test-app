Q = [
    ('What outside diameter does a dash eight rigid aircraft tube have?', '1/2 inch', ['1/4 inch', '3/8 inch', '5/8 inch'], 'Rigid tubing dash sizes state the outside diameter in sixteenths of an inch. Eight sixteenths reduces to one half.', 'F053 FAA-H-8083-30B p. 9-2'),
    ('A tube measures 0.500 inch outside with 0.035 inch walls. What is its bore?', '0.430 inch', ['0.465 inch', '0.535 inch', '0.570 inch'], 'Inside diameter equals the outside diameter minus twice the tube wall thickness. Subtract 0.070 from 0.500.', 'F054 FAA-H-8083-30B p. 9-2'),
    ('Which dimension determines the hand bender size for a rigid aircraft line?', 'Tube outside diameter', ['Inside flow diameter', 'Tube wall thickness', 'Fitting thread diameter'], 'Select a hand tube bender to match the outside diameter of the tube.', 'F056 FAA-H-8083-30B p. 9-3'),
    ('Which nominal flare tool angle suits a standard AN aircraft fitting?', '37 degrees', ['45 degrees', '30 degrees', '60 degrees'], 'The FAA handbook gives 35 to 37 degrees for aircraft flaring dies, unlike the automotive 45 degrees.', 'F057 FAA-H-8083-30B p. 9-4'),
    ('Per the FAA handbook, which soft aluminum tube is the largest size for double flaring?', '3/8 inch OD', ['1/4 inch OD', '1/2 inch OD', '5/8 inch OD'], 'Use a double flare on soft aluminum tubing of 3/8 inch outside diameter or smaller per the FAA handbook.', 'F058 FAA-H-8083-30B p. 9-5'),
    ('What feature helps prevent a hose slipping off the rigid tube under a clamp?', 'Raised bead', ['Internal chamfer', 'Flared seat', 'Thread relief'], 'A bead on a rigid tube helps retain a clamped hose.', 'F059 FAA-H-8083-30B p. 9-5'),
    ('What operation seats the sleeve on a new flareless tube before final installation?', 'Presetting', ['Double flaring', 'Beading', 'Swaging a hose'], 'A flareless sleeve must be preset on the tubing before final assembly.', 'F060 FAA-H-8083-30B p. 9-5'),
    ('Which two parts slide onto a tube in order before a flareless fitting is preset?', 'Nut then sleeve', ['Sleeve then nut', 'Cone then nut', 'Nut then cone'], 'Slide the nut on before the sleeve when preparing a flareless fitting.', 'F061 FAA-H-8083-30B p. 9-6'),
    ('An AN fitting is blue under the standard color scheme. What metal does that indicate?', 'Aluminum alloy', ['Carbon steel', 'Aluminum bronze', 'Stainless steel'], 'Standard AN fittings use black for steel and blue for aluminum alloy.', 'F062 FAA-H-8083-30B p. 9-8'),
    ('Why leave a slight bend in a long rigid tube between fixed connections?', 'Allow for thermal movement', ['Control fluid pulsation', 'Increase working pressure', 'Maintain drainage slope'], 'A slight bend in an otherwise straight run allows for temperature changes and vibration.', 'F063 FAA-H-8083-30B p. 9-16'),
    ('What does a spiral identification stripe on an otherwise straight installed hose indicate?', 'Torsional strain', ['External abrasion', 'Pressure expansion', 'Axial compression'], "A spiral in a straight hose's lay line reveals twist in installation.", 'F064 FAA-H-8083-30B p. 9-21'),
    ('What rating is reduced when a flexible hose runs around too sharp a bend?', 'Burst pressure', ['Fluid temperature', 'Proof test duration', 'Fitting torque'], "A bend tighter than the minimum radius reduces the hose's bursting pressure.", 'F065 FAA-H-8083-30B p. 9-21'),
    ('What maximum support interval does the FAA General handbook give for flexible hose?', '24 inches', ['12 inches', '18 inches', '30 inches'], 'The FAA handbook calls for supports at intervals of no more than 24 inches on flexible hose.', 'F066 FAA-H-8083-30B p. 9-21'),
    ('Which clamp best protects rigid tubing in a location subject to vibration?', 'Cushioned loop clamp', ['Plain metal clamp', 'Worm drive clamp', 'Spring band clamp'], 'Cushioned clamps prevent chafing where rigid tubing is exposed to vibration.', 'F068 FAA-H-8083-30B p. 9-22'),
    ('Which rigid tubing dash number matches an outside diameter of three quarters of an inch?', 'Dash 12', ['Dash 8', 'Dash 16', 'Dash 24'], 'Rigid tubing dash sizes state the outside diameter in sixteenths of an inch. Three quarters is twelve sixteenths.', 'F053 FAA-H-8083-30B p. 9-2'),
    ('A tube has a 0.420 inch bore and 0.500 inch outside diameter. How thick is each wall?', '0.040 inch', ['0.080 inch', '0.160 inch', '0.210 inch'], 'Inside diameter equals the outside diameter minus twice the tube wall thickness. Divide the 0.080 inch difference by two.', 'F054 FAA-H-8083-30B p. 9-2'),
]

# Verify each calculated answer against the key above.
CHECKS = [
    (f'{round(0.500 - 2 * 0.035, 3):.3f} inch', Q[1][1]),
    (f'{round((0.500 - 0.420) / 2, 3):.3f} inch', Q[15][1]),
]
