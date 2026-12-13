Q = [
    ('Who chooses the datum used to measure arms on a weight and balance report?', 'Aircraft manufacturer', ['Weighing technician', 'Operating company', 'Scale manufacturer'], 'The aircraft manufacturer establishes the vertical plane from which horizontal arms are measured. The technician uses this datum consistently for every station.', 'F037 FAA-H-8083-30B p. 6-2'),
    ('A 12 lb radio is installed at station +48 inches. What moment does it add?', '+576 lb-in', ['+480 lb-in', '+624 lb-in', '+720 lb-in'], 'Weight multiplied by arm gives moment in pound-inches when arms are in inches. Multiply 12 by 48 to get 576.', 'F038 FAA-H-8083-30B p. 6-3'),
    ('A battery sits 16 inches ahead of the datum. What arm goes on the balance sheet?', '-16 inches', ['+16 inches', '-32 inches', '+32 inches'], 'Stations forward of the datum have negative arms, while those aft have positive arms.', 'F039 FAA-H-8083-30B p. 6-3'),
    ('An airplane weighs 2,400 lb with a moment of +96,000 lb-in. How far aft of the datum is its CG?', '40 inches', ['24 inches', '60 inches', '96 inches'], 'Divide total moment by total weight. A moment of +96,000 lb-in divided by 2,400 lb puts the center of gravity 40 inches aft of the datum.', 'F041 FAA-H-8083-30B p. 6-6'),
    ('A scale reads 684 lb including 9 lb of chocks. What load belongs to the wheel?', '675 lb', ['684 lb', '693 lb', '666 lb'], 'Chocks on the scale are tare, so subtract their weight from the reading. The wheel accounts for 684 - 9 = 675 lb.', 'F042 FAA-H-8083-30B p. 6-5'),
    ('Which item counts toward empty weight when weighing a normally equipped airplane?', 'Fixed tail ballast', ['Removable flight kit', 'Temporary baggage ballast', 'Usable fuel load'], "Fixed ballast is part of the aircraft's empty weight. Remove temporary ballast before weighing.", 'F043 FAA-H-8083-30B pp. 6-4 and 6-22'),
    ('Which FAA record lists the means of leveling an airplane for weighing?', 'Type certificate data sheet', ['Aircraft registration certificate', 'Standard airworthiness certificate', 'Supplemental inspection record'], 'The type certificate data sheet identifies the leveling reference and the datum. The registration certificate identifies ownership.', 'F044 FAA-H-8083-30B p. 6-7'),
    ('No measured density is available. What weight does the FAA handbook assign to 26 US gallons of avgas?', '156 lb', ['174.2 lb', '195 lb', '217.1 lb'], 'The standard avgas weight is 6 lb per US gallon. Multiply 26 by 6 for 156 lb. The 6.7 lb figure applies to turbine fuel.', 'F045 FAA-H-8083-30B p. 6-16'),
    ('A tank contains 50 US gallons of turbine fuel. What standard weight does the FAA handbook give?', '335 lb', ['300 lb', '375 lb', '417.5 lb'], 'The standard turbine fuel weight is 6.7 lb per US gallon. Multiply 50 by 6.7 to get 335 lb. The standard avgas weight would give 300 lb.', 'F046 FAA-H-8083-30B p. 6-16'),
    ('An aircraft is weighed with 180 lb of fuel, including 8 lb unusable. Empty weight includes unusable fuel. What deduction applies?', '172 lb', ['180 lb', '188 lb', '164 lb'], 'When empty weight includes unusable fuel, subtract the full fuel load and add back the unusable fuel. The net deduction is 180 minus 8, or 172 lb.', 'F047 FAA-H-8083-30B p. 6-16'),
    ('Measured avgas weight is 5.8 lb per US gallon. What weight should you use for 25 gallons?', '145 lb', ['150 lb', '167.5 lb', '187.5 lb'], 'Use the measured value when available. Multiplying 25 by 5.8 gives 145 lb, while the standard 6 lb per gallon would give 150 lb.', 'F048 FAA-H-8083-30B p. 6-16'),
    ('Which published limits can eliminate separate forward and aft adverse loading checks after weighing?', 'Empty weight CG range', ['Loaded CG envelope', 'Maximum ramp weight', 'Useful load limits'], 'If the empty weight CG falls within its published range, a separate adverse loading check is unnecessary. If no range is listed, check the most forward and aft legal loading combinations.', 'F049 FAA-H-8083-30B p. 6-15'),
    ('CG station is 110 inches, LEMAC is 95 inches and MAC is 60 inches. What is the CG as a percentage of MAC?', '25% MAC', ['15% MAC', '40% MAC', '75% MAC'], 'Subtract the leading edge station to get 110 - 95 = 15 inches. Divide by the 60-inch mean aerodynamic chord and multiply by 100 for 25% MAC.', 'F050 FAA-H-8083-30B p. 6-28'),
    ('Baggage moves to a forward compartment. How do total weight and signed moment change?', 'Weight unchanged, moment decreases', ['Weight unchanged, moment increases', 'Weight decreases, moment unchanged', 'Weight increases, moment unchanged'], 'The bag now has a smaller arm, so the total signed moment decreases. Its weight stays aboard.', 'F051 FAA-H-8083-30B p. 6-20'),
    ('What does the FAA handbook call fuel normally left after the system is drained?', 'Residual fuel', ['Usable reserve', 'Taxi allowance', 'Minimum fuel'], 'Residual fuel is trapped in the system after normal draining. Minimum fuel is a loading term used for CG checks.', 'F052 FAA-H-8083-30B pp. 6-4 to 6-5'),
    ('A mechanic removes a 12 lb unit at an arm of -60 inches. What is the change in moment?', '+720 lb-in', ['-720 lb-in', '+48 lb-in', '-48 lb-in'], 'Enter a removal as negative weight. Multiplying -12 lb by the -60 inch arm gives a positive change of 720 lb-in.', 'F040 FAA-H-8083-30B pp. 6-21 to 6-23'),
]

# Verify each calculated answer against the key above.
CHECKS = [
    (f'{12 * 48:+.0f} lb-in', Q[1][1]),
    (f'{96000 / 2400:.0f} inches', Q[3][1]),
    (f'{684 - 9:.0f} lb', Q[4][1]),
    (f'{26 * 6:.0f} lb', Q[7][1]),
    (f'{50 * 6.7:.0f} lb', Q[8][1]),
    (f'{180 - 8:.0f} lb', Q[9][1]),
    (f'{25 * 5.8:.0f} lb', Q[10][1]),
    (f'{100 * (110 - 95) / 60:.0f}% MAC', Q[12][1]),
    (f'{-12 * -60:+.0f} lb-in', Q[15][1]),
]
