from math import cos, pi

Q = [
    # Form 1
    (
        "A 60 kg cart experiences 90 N east and 30 N west. What acceleration results?",
        "1.0 m/s² east", ["2.0 m/s² east", "1.0 m/s² west", "2.0 m/s² west"],
        "The net force is 90 − 30 = 60 N east. Dividing by 60 kg gives 1 m/s² east. Adding the magnitudes would ignore the opposing directions.",
        "F021 University Physics Volume 1 5.3 Newton's second law",
    ),
    ("A 4 Ω resistor is in series with parallel 6 Ω and 12 Ω branches. What resistance does the source see?",
     "8.00 Ω",
     ["22.00 Ω", "7.27 Ω", "3.27 Ω"],
     "The parallel pair has resistance 1/(1/6 + 1/12) = 4 Ω. Add the 4 Ω series element to get 8 Ω. Adding all three would treat the branches as a single path.",
     "F025 University Physics Volume 2 10.2 series and parallel networks"),
    # Form 2
    ("A cable pulls with 120 lbf at 60° above horizontal. What work does it do over 5 ft horizontally?",
     "300 ft·lbf",
     ["520 ft·lbf", "600 ft·lbf", "260 ft·lbf"],
     "Only the component along the motion contributes to work. The pull in that direction is 120 cos(60°) = 60 lbf, which does 300 ft·lbf of work over 5 ft. Sine gives the vertical component.",
     "F022 University Physics Volume 1 7.1 constant force"),
    (
        "Voltage across a fixed resistor falls by 20%. How does its power dissipation change?",
        "It falls by 36%", ["It falls by 20%", "It falls by 64%", "It falls by 4%"],
        "Resistive power is voltage squared divided by resistance. The remaining power fraction is 0.80² = 0.64, so the reduction is 36%. The 64% figure is what remains.",
        "F026 University Physics Volume 2 9.5 power in a resistor",
    ),
    # Form 3
    (
        "A 3 kg carriage moving east at 4 m/s rebounds west at 2 m/s. What net impulse acts on it?",
        "18 N·s west", ["18 N·s east", "6 N·s west", "6 N·s east"],
        "Taking east as positive, the momentum changes from +12 to −6 kg·m/s. Final minus initial momentum is −18 kg·m/s, so the impulse is 18 N·s west. Reversal makes the speeds add in magnitude.",
        "F023 University Physics Volume 1 9.2 impulse-momentum theorem",
    ),
    (
        "A junction takes 2 A and 7 A in, with 5 A out. What does the fourth branch carry?",
        "4 A out of the junction", ["4 A into the junction", "10 A out of the junction", "10 A into the junction"],
        "Incoming current totals 9 A. Since 5 A already leaves, another 4 A must leave for the currents to balance. Reversing the given directions of the 2 A and 5 A branches would suggest 10 A instead.",
        "F027 University Physics Volume 2 10.3 junction rule",
    ),
    # Form 4
    (
        "A force (8, −5) N acts at a point moving at (3, 2) m/s. What instantaneous power does it deliver?",
        "14 W", ["34 W", "1 W", "31 W"],
        "Multiply matching components to get 8 × 3 = 24 W and −5 × 2 = −10 W. Adding the two gives 14 W. Pairing perpendicular components would give a different result.",
        "F024 University Physics Volume 1 7.4 instantaneous power",
    ),
    (
        "A wire is stretched to twice its length without changing volume or resistivity. How does resistance change?",
        "It increases fourfold", ["It doubles", "It falls to half", "It falls to one quarter"],
        "At constant volume, doubling length halves cross-sectional area. Resistance scales with length divided by area, so both changes double it for an overall factor of four.",
        "F028 University Physics Volume 2 9.3 resistance of a uniform conductor",
    ),
]

CHECKS = [
    ((90-30)/60, 1),  # F021
    (round(120*cos(pi/3)*5), 300),  # F022
    (3*(-2-4), -18),  # F023
    (8*3-5*2, 14),  # F024
    (4+1/(1/6+1/12), 8),  # F025
    (round(100*(1-.8**2)), 36),  # F026
    (2+7-5, 4),  # F027
    (2/.5, 4),  # F028
]
