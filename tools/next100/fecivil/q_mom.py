Q = [
    (
        "A tensile coupon with a narrower gauge length begins to neck. Which area converts the current load to engineering stress?",
        "Original gauge section area",
        ["Current area at the neck", "Mean area along the deformed gauge length", "Original area under the grips"],
        "Engineering stress uses the original cross section of the gauge length even after necking begins. Dividing by the reduced area at the neck instead gives the average true stress there.",
        "F061 SOLID Introduction to Elasticity eq. 2",
    ),
    (
        "A replacement circular shaft doubles the length and triples the polar area moment. For uniform linear elastic shafts with identical torque and shear modulus, how does twist change?",
        "Falls to two thirds of the original",
        ["Rises to three halves of the original", "Falls to one sixth of the original", "Rises to six times the original"],
        "The twist angle is TL/(GJ), so increasing length multiplies twist and increasing polar area moment divides it. The new angle is 2/3 of the old one. The reciprocal ratio describes how torsional stiffness changes.",
        "F062 SOLID Shear and Torsion eq. 13",
    ),
    (
        "A beam segment carries only a uniform downward load. What shapes do its shear and moment diagrams take?",
        "Linear shear, quadratic moment",
        ["Constant shear, linear moment", "Linear shear, linear moment", "Constant shear, quadratic moment"],
        "A nonzero constant load gives the shear diagram a constant slope. Integrating that linear shear gives a quadratic bending moment. Constant shear would correspond to zero distributed load.",
        "F063 STAT 8.5, 8.7 diagram slopes",
    ),
    (
        "Uniaxial compression produces -600 microstrain in an isotropic elastic coupon. For Poisson's ratio 0.25, what transverse strain develops?",
        "150 microstrain of expansion",
        ["150 microstrain of contraction", "2,400 microstrain of expansion", "2,400 microstrain of contraction"],
        "Multiply axial strain by the negative of Poisson's ratio. The result is -0.25 × (-600) = +150 microstrain, indicating lateral expansion. Dividing by the ratio reverses the relation between the two strains.",
        "F064 SOLID Pressure Vessels eq. 5",
    ),
    (
        "A homogeneous, linearly elastic rectangular beam bends under a pure principal-axis moment of 18 kN·m. With I = 90 million mm⁴, what normal stress magnitude acts 60 mm from the neutral axis?",
        "12 MPa",
        ["24 MPa", "30 MPa", "60 MPa"],
        "Use the perpendicular distance to the fiber of interest in the flexure formula. The moment is 18 million N·mm, giving 18,000,000 × 60/90,000,000 = 12 N/mm², or 12 MPa. Using the full separation between fibers at +60 and -60 mm would double the stress.",
        "F065 SOLID Stresses in Beams eq. 7",
    ),
    (
        "What in-plane principal stresses follow from σx = 70, σy = 10 and τxy = 40 MPa?",
        "90 MPa and -10 MPa",
        ["70 MPa and 10 MPa", "80 MPa and 0 MPa", "110 MPa and -30 MPa"],
        "Mohr's circle has center (70 + 10)/2 = 40 MPa and radius √(30² + 40²) = 50 MPa. The extremes are 40 + 50 = 90 MPa and 40 - 50 = -10 MPa. Using the shear stress alone as the radius overlooks the unequal normal stresses.",
        "F066 SOLID Transformation of Stresses and Strains eq. 11",
    ),
    (
        "A uniform 12-ft elastic tie has EA = 24,000 kip. What elongation results from 20 kip tension?",
        "0.120 in",
        ["0.010 in", "0.240 in", "1.440 in"],
        "Convert 12 ft to 144 in before using force times length divided by axial rigidity. The extension is 20 × 144/24,000 = 0.120 in. Using 12 directly gives 0.010 ft, which still needs conversion to inches.",
        "F067 SOLID Introduction to Elasticity eqs. 2, 4, 6",
    ),
    (
        "A linearly elastic circular shaft carries 900 N·m of pure torque. With polar area moment 450,000 mm⁴, what shear stress acts at radius 12 mm?",
        "24 MPa",
        ["12 MPa", "48 MPa", "96 MPa"],
        "The torsional shear stress is torque times local radius divided by polar area moment. In consistent units this gives 900,000 × 12/450,000 = 24 MPa. Leaving the torque in N·m alongside millimeter dimensions produces a result too small by a factor of 1,000.",
        "F068 SOLID Shear and Torsion eq. 14",
    ),
    (
        "Shear drops linearly from +12 to -4 kN over 5 m without applied couples. Positive shear increases moment. How does bending moment change?",
        "Increases by 20 kN·m",
        ["Decreases by 20 kN·m", "Increases by 40 kN·m", "Decreases by 40 kN·m"],
        "The change in moment equals the signed area under the shear diagram. The average shear is (12 - 4)/2 = 4 kN, so the moment increases by 4 × 5 = 20 kN·m. Averaging the absolute endpoint values loses the sign of the negative shear.",
        "F069 STAT 8.5, 8.7 diagram areas",
    ),
    (
        "A uniform elastic bar is fixed axially and free laterally. With E = 200 GPa and thermal expansion coefficient +12 × 10⁻⁶/°C, what axial stress follows uniform heating by 25°C?",
        "60 MPa in compression",
        ["60 MPa in tension", "30 MPa in compression", "30 MPa in tension"],
        "An unrestrained bar would expand by a strain of 12 × 10⁻⁶ × 25 = 0.00030. To keep the length fixed, the supports induce the opposite elastic strain, giving 200,000 × (-0.00030) = -60 MPa. The supports carry equal opposing forces without splitting the stress in half.",
        "F070 SOLID Atomistic Basis of Elasticity, thermal expansion pp. 6-7",
    ),
    (
        "A solid rectangular beam averages 2 MPa transverse shear stress. Where and how large is the peak?",
        "3 MPa at the neutral axis",
        ["2 MPa at the neutral axis", "3 MPa at the top and bottom faces", "2 MPa at the top and bottom faces"],
        "The rectangular section has a parabolic transverse shear distribution with its peak at the neutral axis. Multiplying the average by 1.5 gives 3 MPa. The outer faces carry peak bending stress under bending, while transverse shear vanishes there.",
        "F071 SOLID Stresses in Beams, rectangular section following eq. 12",
    ),
    (
        "In-plane principal stresses in a plate are +110 and +30 MPa. What is the maximum in-plane shear magnitude?",
        "40 MPa",
        ["55 MPa", "70 MPa", "80 MPa"],
        "The radius of the in-plane Mohr circle is (110 - 30)/2 = 40 MPa. Using zero as the smaller stress would give 55 MPa by bringing an out-of-plane direction into the calculation.",
        "F072 SOLID Transformation of Stresses and Strains eq. 12",
    ),
]

CHECKS = [
    ((2 * 1) / (1 * 3), 2/3),  # F062
    (-0.25 * (-600), 150),  # F064
    (18 * 10**6 * 60 / (90 * 10**6), 12),  # F065
    ((70 + 10)/2 + (((70 - 10)/2)**2 + 40**2)**0.5, 90),  # F066
    ((70 + 10)/2 - (((70 - 10)/2)**2 + 40**2)**0.5, -10),
    (20 * 12 * 12 / 24000, 0.120),  # F067
    (900 * 1000 * 12 / 450000, 24),  # F068
    ((12 - 4) / 2 * 5, 20),  # F069
    (round(-200000 * 12e-6 * 25, 4), -60),  # F070
    (1.5 * 2, 3),  # F071
    ((110 - 30) / 2, 40),  # F072
]
