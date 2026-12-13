from math import sqrt

Q = [
    ('A 28 V bus feeds a 7 ohm heater. How much current flows?', '4 A', ['8 A', '21 A', '196 A'], "Ohm's law gives current in amperes as applied volts divided by resistance in ohms. Divide 28 by 7 to get 4 A.", 'F001 FAA-H-8083-30B p. 12-34'),
    ("A copper lead's cross section doubles at constant temperature and length. What happens to resistance?", 'Falls to half', ['Rises to twice', 'Drops to a quarter', 'Increases fourfold'], "At fixed length and temperature, doubling a uniform metal wire's cross section halves its resistance.", 'F002 FAA-H-8083-30B p. 12-19'),
    ('What power does a 24 V DC motor draw at 12 A?', '288 W', ['144 W', '336 W', '576 W'], 'For a DC load, power in watts equals volts times amperes. The input is 24 x 12 = 288 watts.', 'F003 FAA-H-8083-30B p. 12-21'),
    ('What resistance replaces three series resistors of 5, 10 and 20 ohms?', '35 ohms', ['25 ohms', '30 ohms', '45 ohms'], 'Series resistances add because the current passes through each resistance in turn. Add 5, 10 and 20 to get 35 ohms.', 'F004 FAA-H-8083-30B p. 12-34'),
    ('A 28 V loop has three drops. Two measure 8 V and 6 V. What remains?', '14 V', ['20 V', '22 V', '26 V'], 'The signed sum of all voltage rises and drops around a closed loop is zero. Subtract both known drops from 28 V.', 'F005 FAA-H-8083-30B p. 12-36'),
    ('What resistance do 6 ohms and 12 ohms in parallel present together?', '4 ohms', ['3 ohms', '9 ohms', '18 ohms'], 'Parallel resistors add by reciprocals, giving less resistance than the smallest branch. The reciprocal sum is 3/12, giving 4 ohms.', 'F006 FAA-H-8083-30B p. 12-40'),
    ('Three lamps in parallel span an ideal 24 V supply. One opens. What voltage remains across each working lamp?', '24 volts', ['8 volts', '12 volts', '18 volts'], 'A branch wired across the supply has the full supply voltage across it. Opening a neighboring branch leaves those connections intact.', 'F007 FAA-H-8083-30B p. 12-40'),
    ('A sine wave peaks at 100 V. What effective voltage should the meter show?', '70.7 V', ['50.0 V', '63.7 V', '141.4 V'], 'The RMS voltage of a sine wave is about 0.707 times its peak voltage. Multiply 100 by 0.707.', 'F008 FAA-H-8083-30B p. 12-49'),
    ('A 12 microfarad capacitor parallels a 6 microfarad unit. What capacitance results?', '18 microfarads', ['4 microfarads', '6 microfarads', '9 microfarads'], 'Parallel capacitors add directly because the effective plate area increases. Add 12 and 6 to get 18 microfarads.', 'F009 FAA-H-8083-30B p. 12-54'),
    ('In a purely capacitive AC circuit, when do current and voltage reach their positive peaks?', 'Current before voltage', ['Voltage before current', 'Both at the same instant', 'Both a half cycle apart'], 'Current leads voltage in a purely capacitive AC circuit.', 'F010 FAA-H-8083-30B p. 12-54'),
    ('As AC frequency rises, which pair of changes occurs in ideal components?', 'Coil reactance rises, capacitor reactance falls', ['Coil reactance falls, capacitor reactance rises', 'Both reactances rise', 'Both reactances fall'], 'Inductive reactance rises with frequency while capacitive reactance falls.', 'F011 FAA-H-8083-30B p. 12-63'),
    ('An ideal transformer has 600 primary turns and 150 secondary turns. What does 120 V AC produce?', '30 V', ['40 V', '90 V', '480 V'], 'An ideal transformer changes voltage in proportion to the turns on each winding. The secondary has one quarter as many turns so it delivers one quarter the voltage.', 'F012 FAA-H-8083-30B p. 12-65'),
    ('A 10 A ammeter has a 1 mA movement. At full scale, what current takes the shunt path?', '9.999 A', ['9.990 A', '9.900 A', '10.001 A'], "A shunt resistor carries the current in excess of the meter movement's rating. Subtract 0.001 A from 10 A.", 'F013 FAA-H-8083-30B p. 12-69'),
    ("Where should a conventional inline meter go to measure a landing light's current?", 'In series with the lamp', ['Across the lamp terminals', 'Across the closed switch', 'In parallel with the fuse'], 'An ammeter goes in series with the load so its current passes through the meter.', 'F014 FAA-H-8083-30B pp. 12-69 to 12-70'),
    ('Which connection measures the voltage drop through a closed relay contact under load?', 'Across the contact terminals', ['Between the coil terminals', 'In series with the load', 'In series with the coil'], 'Connect a voltmeter in parallel across the two points being compared.', 'F015 FAA-H-8083-30B p. 12-71'),
    ('Which instrument tests a disconnected cable for leakage through its insulation at elevated voltage?', 'Megohmmeter', ['Wheatstone bridge', 'Milliammeter', 'Frequency meter'], 'A megohmmeter supplies a test voltage to measure high insulation resistance.', 'F016 FAA-H-8083-30B p. 12-72'),
    ('What converts an alternating input for a permanent magnet DC meter movement?', 'Rectifier', ['Transformer', 'Inverter', 'Transducer'], 'The rectifier in an AC meter converts alternating current to direct current.', 'F017 FAA-H-8083-30B p. 12-74'),
    ('Which instrument directly checks the specific gravity in a flooded lead-acid cell?', 'Hydrometer', ['Voltmeter', 'Hygrometer', 'Load tester'], "A hydrometer tests the specific gravity of a flooded battery's electrolyte.", 'F018 FAA-H-8083-30B p. 12-90'),
    ('Which connection forward biases a silicon junction diode with a suitable supply and current limiter?', 'Positive to P, negative to N', ['Negative to P, positive to N', 'Both sides to positive', 'Both sides to negative'], 'Applying positive voltage to the P side relative to the N side forward biases a diode.', 'F019 FAA-H-8083-30B p. 12-98'),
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
