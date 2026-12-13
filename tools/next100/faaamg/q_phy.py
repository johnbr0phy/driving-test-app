Q = [
    ('A hoist does 1,650 foot-pounds of work each second. What mechanical horsepower is delivered?', '3 hp', ['0.05 hp', '5.5 hp', '30 hp'], 'One horsepower equals 550 foot-pounds per second. Dividing 1,650 by 550 gives 3 hp. The factor 33,000 applies to work per minute.', 'F153 FAA-H-8083-30B p. 5-6'),
    ('An aircraft doubles its taxi speed at constant mass. How does its kinetic energy change?', 'Increases fourfold', ['Doubles', 'Increases eightfold', 'Remains unchanged'], 'Kinetic energy varies directly with mass and with the square of speed. Squaring the speed factor gives four.', 'F154 FAA-H-8083-30B p. 5-4'),
    ('A lift raises a 240 lb engine 6 feet. What potential energy does it gain?', '1,440 ft-lb', ['40 ft-lb', '720 ft-lb', '2,880 ft-lb'], 'The increase in gravitational potential energy is weight times vertical rise. Multiply 240 lb by 6 feet to get 1,440 ft-lb.', 'F155 FAA-H-8083-30B p. 5-3'),
    ('A perpendicular 16 lb pull acts 18 inches from a socket center. What torque results?', '24 ft-lb', ['18 ft-lb', '32 ft-lb', '288 ft-lb'], 'Torque equals the pull times its perpendicular arm. Convert 18 inches to 1.5 feet, then multiply by 16 to get 24 ft-lb. The product 288 is in inch-pounds.', 'F156 FAA-H-8083-30B p. 5-7'),
    ('A lever raises 420 lb with a 35 lb effort. What is its mechanical advantage?', '12 to 1', ['6 to 1', '15 to 1', '24 to 1'], 'Mechanical advantage is the output force divided by the input force. Dividing 420 by 35 gives 12.', 'F157 FAA-H-8083-30B p. 5-8'),
    ('A gauge shows 30 psi where atmospheric pressure is 14 psi. What is absolute pressure?', '44 psia', ['16 psia', '30 psia', '58 psia'], 'Absolute pressure equals gauge pressure plus local atmospheric pressure. Adding 14 to 30 gives 44 psia.', 'F158 FAA-H-8083-30B p. 5-23'),
    ('Sealed gas at 40 psia is compressed to half its volume at constant temperature. What pressure results?', '80 psia', ['20 psia', '40 psia', '160 psia'], 'At constant temperature, absolute gas pressure varies inversely with volume for a fixed gas mass. Halving the volume doubles the pressure.', 'F159 FAA-H-8083-30B p. 5-24'),
    ('Four liters of gas warm from 300 K to 450 K at constant pressure. What volume results?', '6 liters', ['2.67 liters', '5 liters', '9 liters'], 'At constant pressure, gas volume is proportional to absolute temperature. The volume becomes 4 x 450/300 = 6 liters.', 'F160 FAA-H-8083-30B p. 5-25'),
    ('Two hydraulic pistons are level. The output piston has twice the input area. How do output pressure and force compare?', 'Same pressure, twice the force', ['Twice the pressure, same force', 'Half the pressure, same force', 'Same pressure, half the force'], 'At the same level, the fluid transmits the applied pressure equally to both pistons. Force equals pressure times area, so doubling area doubles the force.', 'F161 FAA-H-8083-30B pp. 5-27 to 5-28'),
    ('What force acts on a 3-square-inch piston with a pressure difference of 800 psi?', '2,400 lb', ['267 lb', '1,600 lb', '7,200 lb'], 'A hydraulic piston delivers a force equal to pressure difference multiplied by effective area. Multiply 800 by 3 to get 2,400 pounds.', 'F162 FAA-H-8083-30B p. 5-28'),
    ('Liquid flows steadily through a level venturi without energy loss. What changes from inlet to throat?', 'Speed rises, static pressure falls', ['Speed falls, static pressure rises', 'Speed rises, static pressure rises', 'Speed falls, static pressure falls'], "The narrow throat makes the liquid speed up. By Bernoulli's principle, static pressure drops as speed increases in this level flow.", 'F163 FAA-H-8083-30B p. 5-30'),
    ('A part weighs 48 lb in air and displaces 18 lb of water when submerged. What is its apparent weight underwater?', '30 lb', ['18 lb', '48 lb', '66 lb'], 'The displaced water provides an upward force of 18 lb. Subtract it from 48 lb to get an apparent weight of 30 lb.', 'F164 FAA-H-8083-30B p. 5-26'),
    ('Heat travels through a solid spar from a hot fitting. Which process transfers it along the metal?', 'Conduction', ['Convection', 'Radiation', 'Evaporation'], 'Conduction transfers heat through the solid by direct contact. Convection requires fluid motion.', 'F165 FAA-H-8083-30B p. 5-19'),
    ('Warm air circulates past a cold cabin panel. Which process carries energy with the moving air?', 'Convection', ['Conduction', 'Radiation', 'Condensation'], 'The bulk motion of the air carries heat by convection. Heat traveling through the solid panel is conduction.', 'F166 FAA-H-8083-30B p. 5-20'),
    ('Why is rolling a load across a level floor generally easier than sliding the same load?', 'Less resistance from friction', ['Less downward force on the floor', 'Less inertia at the same speed', 'Lower gravitational acceleration'], 'Rolling friction is generally lower than sliding friction. The load still has the same weight and inertia.', 'F167 FAA-H-8083-30B p. 5-5'),
    ("A gallon of liquid weighs 8 lb. A gallon of water weighs 8.35 lb. What is the liquid's approximate specific gravity?", '0.96', ['1.04', '0.35', '1.35'], 'Compare the weights of equal volumes under the same conditions. The ratio is 8/8.35, about 0.96. Inverting the ratio gives 1.04.', 'F168 FAA-H-8083-30B p. 5-2'),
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
    (f'{48 - 18:.0f} lb', Q[11][1]),
    (f'{round(8 / 8.35, 2):.2f}', Q[15][1]),
]
