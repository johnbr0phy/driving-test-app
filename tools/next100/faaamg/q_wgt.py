Q = [
    ('Who establishes the reference plane for measuring arms when weighing an aircraft?', 'Aircraft manufacturer', ['Weighing technician', 'Airport surveyor', 'Scale manufacturer'], 'The manufacturer chooses the vertical reference plane used to measure horizontal arms.', 'F037 FAA-H-8083-30B p. 6-2'),
    ('A 12 lb radio is installed at station +48 inches. What moment does it add?', '+576 lb-in', ['+480 lb-in', '+624 lb-in', '+720 lb-in'], 'Weight multiplied by arm gives moment in pound-inches when arms are in inches. Multiply 12 by 48 to get 576.', 'F038 FAA-H-8083-30B p. 6-3'),
    ('A battery sits 16 inches ahead of the datum. What arm goes on the balance sheet?', '-16 inches', ['+16 inches', '-32 inches', '+32 inches'], 'Stations forward of the datum have negative arms, while those aft have positive arms.', 'F039 FAA-H-8083-30B p. 6-3'),
    ('An airplane weighs 2,400 lb with a total moment of 96,000 lb-in. Where is its CG?', '40 inches', ['24 inches', '60 inches', '96 inches'], 'Divide the sum of the signed moments by total weight to locate the center of gravity. Divide 96,000 by 2,400.', 'F041 FAA-H-8083-30B p. 6-6'),
    ('A scale reads 684 lb including 9 lb of chocks. What load belongs to the wheel?', '675 lb', ['684 lb', '693 lb', '666 lb'], 'Subtract tare, such as chocks resting on the scales, from the indicated weight. Subtract 9 from 684.', 'F042 FAA-H-8083-30B p. 6-5'),
    ('Which item belongs in aircraft empty weight when weighing a normally equipped airplane?', 'Fixed tail ballast', ["Pilot's flight bag", 'Removable cargo ballast', 'Usable fuel load'], 'Fixed ballast stays in the empty weight of the aircraft.', 'F043 FAA-H-8083-30B p. 6-4'),
    ('Which FAA type document lists the leveling method for weighing a certificated airplane?', 'Type certificate data sheet', ['Aircraft registration certificate', 'Airworthiness certificate', 'Weight and balance log entry'], 'The type certificate data sheet gives the means of leveling the aircraft for weighing.', 'F044 FAA-H-8083-30B p. 6-7'),
    ('No measured density is available. What weight does the FAA handbook assign to 26 US gallons of avgas?', '156 lb', ['174.2 lb', '195 lb', '217.1 lb'], 'The FAA handbook uses 6 pounds per US gallon for avgas unless a specific value is known. Multiply 26 by 6.', 'F045 FAA-H-8083-30B p. 6-16'),
    ('Using FAA handbook standard weights, what does 50 US gallons of turbine fuel weigh?', '335 lb', ['300 lb', '375 lb', '418 lb'], 'The FAA handbook uses 6.7 pounds per US gallon for turbine fuel absent a specific weight. Multiply 50 by 6.7.', 'F046 FAA-H-8083-30B p. 6-16'),
    ('Full tanks contain 180 lb including 8 lb unusable. Empty weight includes unusable fuel. What is the net deduction?', '172 lb', ['180 lb', '188 lb', '164 lb'], 'When empty weight includes unusable fuel, subtract the full fuel load and add back the unusable fuel. The net deduction is 180 minus 8, or 172 lb.', 'F047 FAA-H-8083-30B p. 6-16'),
    ('A gallon of avgas weighs 5.8 lb today. What weight should a mechanic use for 25 US gallons during weighing?', '145 lb', ['150 lb', '167.5 lb', '187.5 lb'], 'A measured weight per gallon takes precedence over a standard fuel weight. Multiply 25 by 5.8 to get 145 lb.', 'F048 FAA-H-8083-30B p. 6-16'),
    ('Which published range can spare a mechanic separate forward and aft adverse loading checks when its conditions hold?', 'Empty weight CG range', ['Takeoff speed range', 'Operating weight range', 'Landing gear travel range'], 'A published empty weight CG range can eliminate the need for adverse loading calculations when its conditions are met.', 'F049 FAA-H-8083-30B p. 6-15'),
    ('The CG is at 110 inches, LEMAC at 95 and MAC length 60. Where is the CG?', '25% MAC', ['15% MAC', '40% MAC', '75% MAC'], 'Subtract the leading edge station from the CG station and divide by mean aerodynamic chord before converting to percent. The difference is 15 inches, or one quarter of 60.', 'F050 FAA-H-8083-30B p. 6-28'),
    ('A bag moves to a forward compartment on the same airplane. What happens to weight and moment?', 'Weight unchanged, moment decreases', ['Weight unchanged, moment increases', 'Weight decreases, moment unchanged', 'Weight increases, moment unchanged'], 'Moving baggage forward reduces the total moment without changing aircraft weight.', 'F051 FAA-H-8083-30B p. 6-20'),
    ('What does the FAA handbook call fuel normally left after the system is drained?', 'Residual fuel', ['Usable reserve', 'Taxi allowance', 'Minimum fuel'], 'Residual fuel is the fuel that normally stays in the system after draining.', 'F052 FAA-H-8083-30B p. 6-4'),
    ('An installed box contributes 720 lb-in at a positive 60-inch arm. How much does it weigh?', '12 lb', ['18 lb', '24 lb', '36 lb'], 'Weight multiplied by arm gives moment in pound-inches when arms are in inches. Rearrange to divide 720 by 60.', 'F038 FAA-H-8083-30B p. 6-3'),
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
    (f'{720 / 60:.0f} lb', Q[15][1]),
]
