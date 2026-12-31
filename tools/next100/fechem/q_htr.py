from math import exp, log

Q = [
    # Form 1
    (
        "Two bonded 40 mm slabs cover 2 m². Conductivities are 0.2 and 0.8 W/(m·K). What is their series resistance?",
        "0.125 K/W", ["0.250 K/W", "0.020 K/W", "0.080 K/W"],
        "Each layer conducts across the full area. The two resistances are 0.04/(0.2 × 2) = 0.100 K/W and 0.04/(0.8 × 2) = 0.025 K/W. They act in series, so the total is 0.125 K/W.",
        "F101 Lienhard 6e 2.3 plane wall and series paths",
    ),
    (
        "A 3 ft² panel at 165°F heats 125°F air by convection alone. What mean coefficient gives 240 Btu/h?",
        "2.00 Btu/(h·ft²·°F)", ["6.00 Btu/(h·ft²·°F)", "0.48 Btu/(h·ft²·°F)", "0.64 Btu/(h·ft²·°F)"],
        "The temperature difference is 165 − 125 = 40°F. Divide 240 Btu/h by 3 ft² and 40°F to get 2 Btu/(h·ft²·°F). Dividing by the temperature difference alone omits the area.",
        "F105 Lienhard 6e 1.3 equation 1.17",
    ),
    (
        "A black surface warms from 400 K to 600 K. What is the final-to-initial emissive power ratio?",
        "5.06", ["2.25", "3.38", "1.50"],
        "Blackbody emissive power scales with absolute temperature to the fourth power. The ratio is (600/400)⁴ = 5.0625, about 5.06.",
        "F109 Lienhard 6e 1.3 equation 1.28",
    ),
    (
        "An exchanger has end temperature differences of 50 K and 10 K. What is its logarithmic mean difference?",
        "24.9 K", ["30.0 K", "22.4 K", "57.2 K"],
        "Subtract the end differences to get 40 K, then divide by ln(50/10) to get 24.9 K. Their arithmetic mean of 30 K ignores the varying temperature driving force.",
        "F113 Lienhard 6e 3.2 equation 3.12",
    ),
    # Form 2
    ("A cylindrical sleeve's radius ratio rises from 2 to 4 at fixed inner radius, length and conductivity. How does radial conduction resistance change?",
     "It rises by 100%",
     ["It rises by 200%", "It rises by 300%", "It rises by 50%"],
     "Cylindrical resistance is proportional to the natural logarithm of the radius ratio. The change is ln(4)/ln(2) = 2, even though the material thickness triples.",
     "F102 Lienhard 6e 2.3 equation 2.22"),
    (
        "A 25 mm tube gives Nu = 40 with fluid conductivity 0.50 W/(m·K). What is the film coefficient?",
        "800 W/(m²·K)", ["1,600 W/(m²·K)", "3,200 W/(m²·K)", "400 W/(m²·K)"],
        "Solve Nu = hD/k for h. Using diameter in meters gives 40 × 0.50/0.025 = 800 W/(m²·K). Using the radius would double that estimate.",
        "F106 Lienhard 6e 7.2 pipe flow, Fig. 7.4",
    ),
    (
        "A diffuse 3 m² panel sends 30% of its radiation to a 5 m² panel. What is the reverse view factor?",
        "0.18", ["0.50", "0.30", "0.82"],
        "Reciprocity equates the two area-weighted view factors. From the larger panel the factor is 3 × 0.30/5 = 0.18. Reversing the area ratio gives 0.50.",
        "F110 Lienhard 6e 10.3 equation 10.15",
    ),
    (
        "Two streams enter 80 K apart. Capacity rates are 2 and 3 kW/K. What effectiveness gives 120 kW duty?",
        "75%", ["50%", "30%", "60%"],
        "The smaller capacity rate limits the maximum duty to 2 × 80 = 160 kW. Actual duty is 120/160 = 75% of that value. Using the larger capacity rate gives 50%.",
        "F114 Lienhard 6e 3.3 equation 3.16",
    ),
    # Form 3
    (
        "Cylindrical insulation has k = 0.06 W/(m·K) and external h = 12 W/(m²·K). What is the critical outer diameter?",
        "10 mm", ["5 mm", "20 mm", "2.5 mm"],
        "The critical cylindrical radius is k/h = 0.005 m, or 5 mm. The question asks for diameter, so double that radius to get 10 mm.",
        "F103 Lienhard 6e 2.3 equation 2.27",
    ),
    (
        "A solid cools by convection with Bi = 0.003. Which approximation does this support?",
        "Temperature is nearly uniform inside the solid", ["The outer film offers negligible resistance", "The center stays near its starting temperature", "Temperature varies linearly through the solid"],
        "A small Biot number means internal conduction offers little resistance compared with the external film. The solid can cool nearly uniformly while remaining warmer than the fluid.",
        "F107 Lienhard 6e 1.3 lumped-capacity criterion",
    ),
    ("A diffuse gray coating emits 70% as much as a blackbody at equal temperature. How much of 450 W incident radiation does it absorb?",
     "315 W",
     ["135 W", "220.5 W", "94.5 W"],
     "The emission ratio gives an emissivity of 0.70. For the diffuse gray surface the absorptivity is also 0.70, so it absorbs 0.70 × 450 = 315 W.",
     "F111 Lienhard 6e 10.2 equation 10.8c"),
    (
        "A clean exchanger has U = 500 W/(m²·K). Fouling adds 0.0005 m²·K/W on the same area basis. What is the new U?",
        "400 W/(m²·K)", ["375 W/(m²·K)", "667 W/(m²·K)", "2,000 W/(m²·K)"],
        "Add resistance to the reciprocal coefficient. The total is 1/500 + 0.0005 = 0.0025 m²·K/W. Inverting gives 400 W/(m²·K).",
        "F115 Lienhard 6e 2.4 fouling resistance",
    ),
    # Form 4
    (
        "A joint carries 8 kW/m² with a 4 K temperature jump. What is its contact conductance per unit area?",
        "2,000 W/(m²·K)", ["500 W/(m²·K)", "32,000 W/(m²·K)", "8,000 W/(m²·K)"],
        "Contact conductance equals heat flux divided by the interface temperature drop. Convert the flux to 8,000 W/m² and divide by 4 K to get 2,000 W/(m²·K).",
        "F104 Lienhard 6e 2.3 contact resistance",
    ),
    (
        "A lumped sensor starts at 90°C in a 30°C bath. What temperature does it reach after one time constant?",
        "52.1°C", ["67.9°C", "33.1°C", "56.9°C"],
        "The initial difference from the bath is 60 K. After one time constant the difference has fallen to 60/e, so the reading is 30 + 60/e = 52.1°C. Decaying the entire Celsius reading gives 33.1°C.",
        "F108 Lienhard 6e 1.3 equations 1.22 and 1.23",
    ),
    (
        "A blackbody's wavelength spectrum peaks at 6 μm. How does the peak shift when absolute temperature rises 50%?",
        "2 μm shorter", ["3 μm longer", "3 μm shorter", "2 μm longer"],
        "Wien's law keeps peak wavelength times absolute temperature constant. A 50% increase multiplies temperature by 1.5, so the peak shifts to 6/1.5 = 4 μm, a decrease of 2 μm.",
        "F227 Lienhard 6e 1.3 equation 1.29",
    ),
    (
        "An exchanger has UA = 12 kW/K and stream capacity rates of 4 and 8 kW/K. What is its NTU?",
        "3.00", ["1.50", "1.00", "0.33"],
        "NTU compares exchanger conductance with the smaller stream capacity rate. Divide 12 by 4 to get 3. Using 8 would give 1.5.",
        "F116 Lienhard 6e 3.3 equation 3.18",
    ),
]

CHECKS = [
    (round(.04/(.2*2)+.04/(.8*2),3), .125),  # F101
    (log(4)/log(2), 2),  # F102
    (2*1000*.06/12, 10),  # F103
    (8000/4, 2000),  # F104
    (240/(3*(165-125)), 2),  # F105
    (40*.5/.025, 800),  # F106
    (round(30+60/exp(1),1), 52.1),  # F108
    (round((600/400)**4,2), 5.06),  # F109
    (round(3*.3/5,2), .18),  # F110
    (round(.70*450), 315),  # F111
    (6-6/1.5, 2),  # F227
    (round(40/log(5),1), 24.9),  # F113
    (120/(2*80)*100, 75),  # F114
    (1/(1/500+.0005), 400),  # F115
    (12/4, 3),  # F116
]
