Q = [
    # Form 1
    ("A binary liquid has dCₐ/dz = −400 mol/m⁴ and uniform total concentration. With D = 2×10⁻⁹ m²/s, what is Jₐ,z?",
     "+8 × 10⁻⁷ mol/(m²·s)",
     ["−8 × 10⁻⁷ mol/(m²·s)", "+8 × 10⁻⁶ mol/(m²·s)", "−8 × 10⁻⁶ mol/(m²·s)"],
     "Fick's law puts a minus sign before the diffusivity times the concentration gradient. Multiplying −2 × 10⁻⁹ by −400 gives +8 × 10⁻⁷ mol/(m²·s), toward lower concentration.",
     "F117 Lamm and Jarboe 2 equations 1.1 and 1.2"),
    ("On a ternary phase diagram for two liquids, what does a tie line connect?",
     "Extract and raffinate in equilibrium",
     ["Feed and solvent before mixing", "Feed and raffinate of the last stage", "Solvent and mixture after blending"],
     "The two endpoints are compositions of coexisting liquid phases. A line joining incoming feed and solvent instead locates their overall mixture.",
     "F121 Lamm and Jarboe 3 Hunter Nash method"),
    ("A steady binary column has 33 mol% A in feed, 85% in distillate and 5% in bottoms. What fraction of molar feed leaves overhead?",
     "35.0%",
     ["38.8%", "65.0%", "58.3%"],
     "Subtract the bottoms composition from the feed and distillate compositions. The distillate fraction is (0.33 − 0.05)/(0.85 − 0.05) = 0.35 by the component balance.",
     "F125 Lamm and Jarboe 5 introduction and overall balances"),
    (
        "Reverse osmosis at constant permeance has Δπ = 20 bar. How does flux change as ΔP rises from 30 to 40 bar?",
        "It doubles", ["It rises by one third", "It rises by one fifth", "It falls by half"],
        "The net driving pressure starts at 30 − 20 = 10 bar and ends at 40 − 20 = 20 bar. Solvent flux therefore doubles. Using hydraulic pressure alone gives a smaller increase.",
        "F129 Lamm and Jarboe 6 reverse osmosis",
    ),
    # Form 2
    ("Total molar flux is 20 mol/(m²·s). A has mole fraction 0.3 and flux −2 mol/(m²·s) relative to molar-average motion. What is A's stationary-frame flux?",
     "4 mol/(m²·s)",
     ["8 mol/(m²·s)", "12 mol/(m²·s)", "16 mol/(m²·s)"],
     "Bulk motion carries 0.3 × 20 = 6 mol/(m²·s) of A. Its diffusion opposes that motion, so the total for A is 6 − 2 = 4 mol/(m²·s).",
     "F118 Lamm and Jarboe 2 equation 1.2"),
    (
        "Two liquids enter a 180 L mixing chamber at 12 and 18 L/min. What is the nominal residence time?",
        "6 minutes", ["10 minutes", "15 minutes", "30 minutes"],
        "Together the liquids enter at 30 L/min, so the mixed volume represents 180/30 = 6 minutes of feed. Dividing by one phase's flow ignores the other stream.",
        "F122 Lamm and Jarboe 3 mixer-settler sizing",
    ),
    (
        "With constant molar overflow and a total condenser, R = 3 and xD = 0.92. Which rectifying line applies?",
        "y = 0.75x + 0.23", ["y = 0.25x + 0.69", "y = 0.75x + 0.69", "y = 0.25x + 0.23"],
        "The slope is R/(R + 1) = 3/4. The intercept is xD/(R + 1) = 0.92/4 = 0.23. Multiplying the distillate composition by the slope would give the wrong intercept.",
        "F126 Lamm and Jarboe 5 equation 21.1",
    ),
    (
        "Cake resistance reaches three times the clean membrane resistance. At fixed pressure and viscosity, what fraction of clean flux remains?",
        "One quarter", ["One third", "Two thirds", "Three quarters"],
        "The membrane still resists flow after cake forms. Total resistance is four times its clean value, so only one quarter of the original flux remains.",
        "F130 Lamm and Jarboe 6 dead-end filtration",
    ),
    # Form 3
    (
        "Momentum diffusivity triples while mass diffusivity doubles. How does the Schmidt number change?",
        "It increases by 50%", ["It decreases by 33%", "It increases by 500%", "It decreases by 83%"],
        "Schmidt number divides kinematic viscosity, the momentum diffusivity, by mass diffusivity. Its new value is 3/2 of the old one. Multiplying the factors would give six times the original.",
        "F119 Lamm and Jarboe 2 equations 1.8 and 1.9",
    ),
    (
        "An absorber has liquid-to-gas molar flow ratio 2.4 and equilibrium line y = 1.2x. What is the absorption factor?",
        "2.00", ["2.88", "0.50", "0.35"],
        "Divide the molar flow ratio by the equilibrium slope. The absorption factor is 2.4/1.2 = 2.00. Its reciprocal, 0.50, is the stripping factor.",
        "F123 Lamm and Jarboe 4 overview and equation 8.1",
    ),
    (
        "Feed enters a column as saturated liquid with mole fraction 0.42. Where is its McCabe-Thiele feed line?",
        "Vertical at x = 0.42", ["Horizontal at y = 0.42", "Vertical at x = 0.58", "Horizontal at y = 0.58"],
        "Saturated liquid gives q = 1, so the feed line runs vertically through the feed composition. A saturated vapor would give a horizontal line.",
        "F127 Lamm and Jarboe 5 feed conditions and q-line",
    ),
    (
        "A Langmuir adsorbent has equilibrium constant 0.25 kPa⁻¹. Which solute partial pressure gives half of maximum loading?",
        "4.00 kPa", ["2.00 kPa", "0.25 kPa", "0.50 kPa"],
        "The fractional loading is Kp/(1 + Kp), which equals one half when Kp = 1. Divide 1 by 0.25 kPa⁻¹ to obtain 4 kPa.",
        "F131 Lamm and Jarboe 7 equation 31.3",
    ),
    # Form 4
    ("Gas and liquid film coefficients k_p and k_c use pressure and concentration respectively. For c* = H′p, which expression gives the overall liquid-side resistance?",
     "H′/k_p + 1/k_c",
     ["1/k_c − H′/k_p", "1/(k_c + k_p/H′)", "1/(k_c − k_p/H′)"],
     "A pressure drop across the gas film corresponds to a liquid concentration drop H′ times as large. The two drops add at a common flux, giving H′/k_p + 1/k_c. Adding the coefficients would model parallel paths.",
     "F120 Lamm and Jarboe 2 two-film theory"),
    ("A countercurrent absorber uses mutually insoluble solvent and carrier. For solute-free mole ratios, what is the operating-line slope of gas Y versus liquid X?",
     "Solvent molar flow over carrier molar flow",
     ["Carrier molar flow over solvent molar flow", "Absorbed molar flow over solvent molar flow", "Absorbed molar flow over carrier molar flow"],
     "With mutually insoluble solvent and carrier, a solute balance gives the change in Y as the change in X times solvent flow divided by carrier flow. Reversing the axes would invert the ratio.",
     "F124 Lamm and Jarboe 4 operating line, equation 9.1"),
    (
        "Binary equilibrium gives xₐ = 0.40 and yₐ = 0.70. What is the relative volatility of A to B?",
        "3.50", ["1.75", "0.50", "0.29"],
        "The A/B mole ratio is 0.70/0.30 in vapor and 0.40/0.60 in liquid. Dividing the first by the second gives 3.50. Using 0.70/0.40 alone gives A's equilibrium ratio.",
        "F128 Lamm and Jarboe 5 relative volatility",
    ),
    ("A Freundlich isotherm uses partial pressure to the power 1/n with n = 2. How does loading change when partial pressure increases ninefold?",
     "It triples",
     ["It rises ninefold", "It rises 81-fold", "It increases 4.5-fold"],
     "The pressure exponent is 1/n, so the loading ratio is the square root of nine. Using n itself as the exponent would give 81 instead of three.",
     "F132 Lamm and Jarboe 7 equation 31.2"),
]

CHECKS = [
    (round(-2e-9*(-400),12), 8e-7),  # F117
    (.3*20-2, 4),  # F118
    ((3/2-1)*100, 50),  # F119
    (180/(12+18), 6),  # F122
    (2.4/1.2, 2),  # F123
    (round((.33-.05)/(.85-.05),3), .35),  # F125
    (round(.92/4,2), .23),  # F126
    (round((.7/.3)/(.4/.6),2), 3.5),  # F128
    ((40-20)/(30-20), 2),  # F129
    (1/(1+3), .25),  # F130
    (1/.25, 4),  # F131
    (9**.5, 3),  # F132
]
