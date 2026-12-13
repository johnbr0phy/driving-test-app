Q = [
    ('A hoist does 1,650 foot-pounds of work each second. What mechanical horsepower is delivered?', '3 hp', ['5 hp', '30 hp', '50 hp'], 'One mechanical horsepower represents 550 foot-pounds of work each second. Divide 1,650 by 550.', 'F153 FAA-H-8083-30B p. 5-6'),
    ('An aircraft doubles its taxi speed at constant mass. How does its kinetic energy change?', 'Increases fourfold', ['Doubles', 'Increases eightfold', 'Remains unchanged'], 'Kinetic energy varies directly with mass and with the square of speed. Squaring the speed factor gives four.', 'F154 FAA-H-8083-30B p. 5-4'),
    ('A lift raises a 240 lb engine 6 feet. What potential energy does it gain?', '1,440 ft-lb', ['40 ft-lb', '720 ft-lb', '2,880 ft-lb'], 'Gravitational potential energy gained equals weight times vertical rise. Multiply the 240 lb weight by 6 feet.', 'F155 FAA-H-8083-30B p. 5-3'),
    ('A perpendicular 16 lb pull acts 18 inches from a socket center. What torque results?', '24 ft-lb', ['18 ft-lb', '32 ft-lb', '288 ft-lb'], 'Torque equals applied force times the perpendicular distance from the pivot to its line of action. Convert 18 inches to 1.5 feet, then multiply by 16.', 'F156 FAA-H-8083-30B p. 5-7'),
    ('A lever raises 420 lb with a 35 lb effort. What is its mechanical advantage?', '12 to 1', ['6 to 1', '15 to 1', '24 to 1'], 'Mechanical advantage is the output force divided by the input force. Dividing 420 by 35 gives 12.', 'F157 FAA-H-8083-30B p. 5-8'),
    ('A gauge shows 30 psi where atmospheric pressure is 14 psi. What is absolute pressure?', '44 psia', ['16 psia', '30 psia', '58 psia'], 'Absolute pressure equals gauge pressure plus local atmospheric pressure. Adding 14 to 30 gives 44 psia.', 'F158 FAA-H-8083-30B p. 5-23'),
    ('Sealed gas at 40 psia is compressed to half its volume at constant temperature. What pressure results?', '80 psia', ['20 psia', '40 psia', '160 psia'], 'At constant temperature, absolute gas pressure varies inversely with volume for a fixed gas mass. Halving the volume doubles the pressure.', 'F159 FAA-H-8083-30B p. 5-24'),
    ('Four liters of gas warm from 300 K to 450 K at constant pressure. What volume results?', '6 liters', ['2.67 liters', '5 liters', '9 liters'], 'At constant pressure a fixed mass of gas occupies a volume proportional to its absolute temperature. Multiply 4 by 450/300.', 'F160 FAA-H-8083-30B p. 5-25'),
    ('An enclosed hydraulic fluid receives an extra 90 psi at rest. How much pressure increase reaches a larger piston?', '90 psi', ['45 psi', '180 psi', '270 psi'], 'A pressure change in a confined stationary liquid is transmitted undiminished in all directions. Piston size affects the force produced at that pressure.', 'F161 FAA-H-8083-30B p. 5-27'),
    ('What force acts on a 3-square-inch piston with a pressure difference of 800 psi?', '2,400 lb', ['267 lb', '1,600 lb', '7,200 lb'], 'A hydraulic piston delivers a force equal to pressure difference multiplied by effective area. Multiply 800 by 3 to get 2,400 pounds.', 'F162 FAA-H-8083-30B p. 5-28'),
    ('Steady ideal flow speeds up at a level venturi throat. How does static pressure respond?', 'Falls below inlet pressure', ['Rises above inlet pressure', 'Matches inlet pressure', 'Falls to absolute zero'], 'In steady ideal flow at constant height, higher speed through a restriction means lower static pressure.', 'F163 FAA-H-8083-30B p. 5-30'),
    ('A submerged float displaces water weighing 18 lb. What upward buoyant force acts on it?', '18 lb', ['9 lb', '36 lb', '81 lb'], 'The buoyant force on an immersed object equals the weight of the fluid it displaces.', 'F164 FAA-H-8083-30B p. 5-26'),
    ('Heat travels along a solid aluminum spar from a hot fitting. Which process transfers it through the spar?', 'Conduction', ['Convection', 'Radiation', 'Evaporation'], 'Heat moving through the body of a solid by direct molecular contact is conduction.', 'F165 FAA-H-8083-30B p. 5-19'),
    ('Warm air circulates past a cold cabin panel. Which process carries energy with the moving air?', 'Convection', ['Conduction', 'Radiation', 'Sublimation'], 'Convection carries heat by the motion of a fluid.', 'F166 FAA-H-8083-30B p. 5-20'),
    ('On a dry hard floor, why does a loaded dolly generally take less force to move than a sliding skid?', 'Rolling resistance is lower', ['Normal force is lower', 'Load inertia is lower', 'Gravity acts at an angle'], 'Rolling friction generally offers less resistance than sliding friction under comparable loads.', 'F167 FAA-H-8083-30B p. 5-5'),
    ('A liquid weighs 8 lb per gallon while water weighs 8.35 under the same conditions. What is its approximate specific gravity?', '0.96', ['1.04', '0.35', '1.35'], 'Specific gravity compares the density of a substance with that of a reference such as water for liquids. Divide 8 by 8.35, giving about 0.96.', 'F168 FAA-H-8083-30B p. 5-2'),
]

# Verify each calculated answer against the key above.
CHECKS = [
    (f'{1650 / 550:.0f} hp', Q[0][1]),
    (f'{240 * 6:,.0f} ft-lb', Q[2][1]),
    (f'{16 * 18 / 12:.0f} ft-lb', Q[3][1]),
    (f'{420 / 35:.0f} to 1', Q[4][1]),
    (f'{30 + 14:.0f} psia', Q[5][1]),
    (f'{40 / 0.5:.0f} psia', Q[6][1]),
    (f'{4 * 450 / 300:.0f} liters', Q[7][1]),
    (f'{3 * 800:,.0f} lb', Q[9][1]),
    (f'{round(8 / 8.35, 2):.2f}', Q[15][1]),
]
