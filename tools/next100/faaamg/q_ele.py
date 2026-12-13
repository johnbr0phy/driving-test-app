from math import sqrt

Q = [
    ('A 28 V bus feeds a 7 ohm heater. How much current flows?', '4 A', ['8 A', '21 A', '196 A'], "Ohm's law gives current in amperes as applied volts divided by resistance in ohms. Divide 28 by 7 to get 4 A.", 'F001 FAA-H-8083-30B p. 12-34'),
    ('A copper wire doubles in cross-sectional area at constant length and temperature. How does resistance change?', 'It halves', ['It doubles', 'It drops to a quarter', 'It quadruples'], 'Resistance varies inversely with cross-sectional area. Doubling area halves resistance, while doubling diameter would reduce it to a quarter.', 'F002 FAA-H-8083-30B p. 12-19'),
    ('What power does a 24 V DC motor draw at 12 A?', '288 W', ['144 W', '336 W', '576 W'], 'For a DC load, power in watts equals volts times amperes. The input is 24 x 12 = 288 watts.', 'F003 FAA-H-8083-30B p. 12-21'),
    ('What is the total resistance of 5, 10 and 20 ohms in series?', '35 ohms', ['2.86 ohms', '25 ohms', '30 ohms'], 'Series resistances add because the current passes through each resistance in turn. Add 5, 10 and 20 to get 35 ohms.', 'F004 FAA-H-8083-30B p. 12-34'),
    ('Three voltage drops in a 28 V loop include 8 V and 6 V. What is the third?', '14 V', ['20 V', '22 V', '26 V'], 'The drops around the loop must total the supply voltage. Subtract both known drops to get 28 - 8 - 6 = 14 V.', 'F005 FAA-H-8083-30B p. 12-36'),
    ('What is the equivalent resistance of 6 ohms and 12 ohms in parallel?', '4 ohms', ['3 ohms', '9 ohms', '18 ohms'], 'Add reciprocals for parallel branches. Here 1/6 + 1/12 = 1/4, so the equivalent resistance is 4 ohms.', 'F006 FAA-H-8083-30B p. 12-40'),
    ('Three lamps in parallel span an ideal 24 V supply. One opens. What voltage remains across each working lamp?', '24 volts', ['8 volts', '12 volts', '18 volts'], 'A branch wired across the supply has the full supply voltage across it. Opening a neighboring branch leaves those connections intact.', 'F007 FAA-H-8083-30B p. 12-40'),
    ('A sine wave peaks at 100 V. What effective voltage should an AC voltmeter show?', '70.7 V', ['50.0 V', '63.7 V', '141.4 V'], 'The effective or RMS voltage of a sine wave is about 0.707 times the peak. Multiplying 100 by 0.707 gives 70.7 V.', 'F008 FAA-H-8083-30B p. 12-49'),
    ('What is the total capacitance of 12 and 6 microfarad capacitors in parallel?', '18 microfarads', ['4 microfarads', '9 microfarads', '12 microfarads'], 'Parallel capacitors add directly because the effective plate area increases. Add 12 and 6 to get 18 microfarads.', 'F009 FAA-H-8083-30B p. 12-54'),
    ('How does current compare with voltage in a purely capacitive AC circuit?', 'Leads by a quarter cycle', ['Lags by a quarter cycle', 'Peaks at the same time', 'Lags by half a cycle'], 'Current leads voltage by 90 degrees, or one quarter cycle. Current lags in a purely inductive circuit.', 'F010 FAA-H-8083-30B p. 12-56'),
    ('As frequency increases, how do the reactances of an ideal coil and capacitor change?', 'Coil rises, capacitor falls', ['Coil falls, capacitor rises', 'Coil rises, capacitor rises', 'Coil falls, capacitor falls'], 'Inductive reactance is proportional to frequency. Capacitive reactance is inversely proportional to frequency.', 'F011 FAA-H-8083-30B p. 12-63'),
    ('An ideal transformer has 120 V AC across 600 primary turns. What voltage appears across 150 secondary turns?', '30 V', ['40 V', '90 V', '480 V'], 'The secondary has 150/600 as many turns as the primary. Multiply 120 V by that ratio to get 30 V.', 'F012 FAA-H-8083-30B p. 12-65'),
    ('A 10 A ammeter has a 1 mA movement. At full scale, what current takes the shunt path?', '9.999 A', ['9.990 A', '9.900 A', '10.001 A'], 'The meter movement carries 1 mA, or 0.001 A. The parallel shunt carries the remaining 10 - 0.001 = 9.999 A.', 'F013 FAA-H-8083-30B p. 12-69'),
    ("In a circuit with two parallel lamps, how should a mechanic connect an ammeter to measure one lamp's current?", 'In series with that lamp', ['In series with the common feed', 'Across the selected lamp', 'Across the supply terminals'], "The meter must carry only the current in the selected branch. The common feed carries both lamps' currents, and connecting an ammeter across the supply can damage it.", 'F014 FAA-H-8083-30B pp. 12-69 to 12-70'),
    ('Where should voltmeter leads go to measure the drop across closed relay contacts under load?', 'On the two switched terminals', ['On the two coil terminals', 'On the load and ground terminals', 'On the supply and ground terminals'], 'Measure the potential difference between the two sides of the closed contacts. Probing the coil measures the voltage driving the relay.', 'F015 FAA-H-8083-30B p. 12-71'),
    ('Which instrument tests a disconnected cable for leakage through its insulation at elevated voltage?', 'Megohmmeter', ['Wheatstone bridge', 'Continuity tester', 'Digital multimeter'], 'A megohmmeter applies a high test voltage to check insulation resistance. Ordinary continuity tests use much lower voltage.', 'F016 FAA-H-8083-30B p. 12-72'),
    ('What converts an alternating input for a permanent magnet DC meter movement?', 'Rectifier', ['Transformer', 'Inverter', 'Multiplier resistor'], 'The rectifier converts alternating current to pulsating direct current for the movement. A transformer alone still produces an alternating output.', 'F017 FAA-H-8083-30B p. 12-74'),
    ('Which instrument directly checks the specific gravity in a flooded lead-acid cell?', 'Hydrometer', ['Voltmeter', 'Hygrometer', 'Load tester'], "A hydrometer floats at a depth set by the electrolyte's density. A voltmeter checks electrical potential across the terminals.", 'F018 FAA-H-8083-30B p. 12-90'),
    ('How does reverse bias affect the depletion region of a PN junction below breakdown?', 'Widens the region', ['Narrows the region', 'Eliminates the region', 'Leaves the width unchanged'], 'Reverse bias pulls majority carriers away from the junction. This widens the depletion region and impedes current flow.', 'F019 FAA-H-8083-30B p. 12-99'),
    ('A series RLC circuit has 8 ohms resistance and equal reactances of 6 ohms. What is its impedance?', '8 ohms', ['6 ohms', '10 ohms', '20 ohms'], 'At series resonance the inductive and capacitive reactances cancel one another. Only the 8 ohms of resistance remain.', 'F020 FAA-H-8083-30B p. 12-63'),
]

# Verify each calculated answer against the key above.
CHECKS = [
    (f'{28 / 7:.0f} A', Q[0][1]),
    (f'{24 * 12:.0f} W', Q[2][1]),
    (f'{5 + 10 + 20:.0f} ohms', Q[3][1]),
    (f'{28 - 8 - 6:.0f} V', Q[4][1]),
    (f'{1 / (1/6 + 1/12):.0f} ohms', Q[5][1]),
    (f'{round(100 / sqrt(2), 1):.1f} V', Q[7][1]),
    (f'{12 + 6:.0f} microfarads', Q[8][1]),
    (f'{120 * 150 / 600:.0f} V', Q[11][1]),
    (f'{10 - 0.001:.3f} A', Q[12][1]),
    (f'{sqrt(8**2 + (6 - 6)**2):.0f} ohms', Q[19][1]),
]
