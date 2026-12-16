from math import cos, hypot, pi, radians

Q = [
    (
        "A uniform 0.40 T field makes 60° with a flat 0.060 m² loop's normal. What flux results?",
        "12.00 mWb",
        ["20.78 mWb", "24.00 mWb", "48.00 mWb"],
        "The field component normal to the loop is 0.40 cos(60°) = 0.20 T. Multiplying by 0.060 m² gives 0.012 Wb, or 12.00 mWb. Using sine would treat the angle as measured from the loop's plane.",
        "F037 OpenStax UP2 13.1, Eq. 13.1 and Fig. 13.4",
    ),
    (
        "At a DC junction, 6 A and 2 A enter and 11 A leaves. What fourth current balances?",
        "3 A entering the junction",
        ["3 A leaving the junction", "7 A entering the junction", "7 A leaving the junction"],
        "The two known incoming currents supply 8 A. The fourth branch must deliver another 3 A to balance the 11 A leaving. Counting the 2 A as outgoing would give a 7 A shortfall.",
        "F041 OpenStax UP2 10.3, Kirchhoff's junction rule",
    ),
    (
        "A DC motor settles at lower speed with unchanged field, voltage and winding resistance. What changes?",
        "Back emf falls, armature current rises",
        [
            "Back emf rises, armature current rises",
            "Back emf falls, armature current falls",
            "Back emf rises, armature current falls",
        ],
        "Slower rotation generates less opposing voltage. The difference between supply voltage and back emf therefore increases, driving more current through the unchanged winding resistance.",
        "F047 OpenStax UP2 13.6, Back Emf, Fig. 13.32",
    ),
    (
        "Current flows forward at 4 A for 3 s, then reverses at 1.5 A for 2 s. What net charge passes?",
        "9 C forward",
        ["15 C forward", "9 C in reverse", "15 C in reverse"],
        "The first interval transfers 4 x 3 = 12 C forward. The second returns 1.5 x 2 = 3 C, leaving 9 C forward. Adding magnitudes counts charge crossing in either direction.",
        "F038 OpenStax UP2 9.1, Eqs. 9.1-9.3",
    ),
    (
        "An ideal capacitor's sinusoidal supply frequency doubles. How do reactance magnitude and current phase relative to voltage behave?",
        "Reactance halves, current leads by 90°",
        [
            "Reactance doubles, current leads by 90°",
            "Reactance halves, current lags by 90°",
            "Reactance doubles, current lags by 90°",
        ],
        "Capacitive reactance magnitude is 1/(2πfC), so doubling frequency halves it. Current follows the rate of change of voltage, reaching its peak a quarter cycle before the voltage peak.",
        "F043 OpenStax UP2 15.2, Capacitor, p. 627 and Eq. 15.3",
    ),
    (
        "A 120-turn, 0.030 m² coil rotates at 1,200 rpm in a uniform 0.40 T field. Its normal sweeps from parallel to antiparallel. What peak emf results?",
        "181.0 V",
        ["28.8 V", "128.0 V", "1,728.0 V"],
        "The angular speed is 1,200(2π/60) = 125.66 rad/s. Peak emf is 120(0.030)(0.40)(125.66) = 181.0 V. Dividing by the square root of two would give the rms voltage.",
        "F046 OpenStax UP2 13.6, Eqs. 13.16-13.18",
    ),
    (
        "At fixed resistivity, wire length doubles and diameter increases by 50%. How does resistance compare?",
        "8/9 of the original",
        ["4/3 of the original", "9/8 of the original", "3/4 of the original"],
        "Resistance scales with length divided by cross-sectional area. Area scales with diameter squared, so the ratio is 2/(1.5²) = 8/9. Using diameter directly gives 4/3.",
        "F039 OpenStax UP2 9.3, Eq. 9.9",
    ),
    (
        "A battery measures 24.0 V unloaded and 21.6 V delivering 8 A. What is its internal resistance?",
        "0.30 Ω",
        ["2.70 Ω", "3.00 Ω", "5.70 Ω"],
        "The internal voltage drop is 24.0 - 21.6 = 2.4 V. Dividing by 8 A gives 0.30 Ω. Using terminal voltage instead gives the external load resistance of 2.70 Ω.",
        "F042 OpenStax UP2 10.1, Eq. 10.1",
    ),
    (
        "A sinusoidal single-phase load draws 12 A rms at 230 V rms with power factor 0.80. What real power does it consume?",
        "2.208 kW",
        ["2.760 kW", "1.104 kW", "1.656 kW"],
        "Multiply rms voltage and current by power factor to get 230(12)(0.80) = 2,208 W. The product of voltage and current alone gives 2,760 VA of apparent power.",
        "F045 OpenStax UP2 15.4, Eqs. 15.12-15.14",
    ),
    (
        "A 5 Ω series resistor precedes parallel 6 Ω and 12 Ω branches. What is the circuit's resistance?",
        "9.00 Ω",
        ["23.00 Ω", "2.22 Ω", "15.00 Ω"],
        "The parallel branches have resistance 1/(1/6 + 1/12) = 4 Ω. The 5 Ω series resistor brings the total to 9 Ω. Adding all three resistances would ignore the branch split.",
        "F040 OpenStax UP2 10.2, Eqs. 10.2-10.3",
    ),
    (
        "A series circuit has R=12 Ω, XL=25 Ω and XC=9 Ω. What is its impedance magnitude?",
        "20.0 Ω",
        ["28.0 Ω", "36.1 Ω", "46.0 Ω"],
        "The inductive and capacitive reactances oppose each other, leaving 25 - 9 = 16 Ω. Resistance and net reactance combine in quadrature, giving √(12² + 16²) = 20 Ω. Adding them directly gives 28 Ω.",
        "F044 OpenStax UP2 15.3, Eq. 15.11",
    ),
    (
        "A motor coil carries constant current in a uniform field. Which orientation produces maximum torque magnitude?",
        "Coil normal at 90° to the field",
        [
            "Coil normal at 0° to the field",
            "Coil normal at 45° to the field",
            "Coil normal at 180° to the field",
        ],
        "The torque magnitude varies with the sine of the angle between the coil normal and the field. That sine reaches one at 90° and vanishes for either parallel alignment.",
        "F048 OpenStax UP2 11.5, Fig. 11.16 and Eqs. 11.19-11.21",
    ),
]

CHECKS = [
    (round(1000*0.40*0.060*cos(radians(60)), 2), 12.00),
    (11 - 6 - 2, 3),
    (4*3 - 1.5*2, 9),
    (round(120*0.03*0.40*1200*2*pi/60, 1), 181.0),
    (2/(1.5**2), 8/9),
    (round((24.0 - 21.6)/8, 2), 0.30),
    (230*12*0.8/1000, 2.208),
    (5 + 1/(1/6 + 1/12), 9),
    (hypot(12, 25-9), 20),
]
