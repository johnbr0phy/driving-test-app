from math import cos, radians, sqrt

Q = [
    (
        "An isolated concentrated couple acts inside a beam span. Which diagram behavior occurs at that point?",
        "Shear stays continuous, moment jumps",
        ["Shear jumps, moment stays continuous", "Shear jumps, moment jumps", "Shear stays continuous, moment stays continuous"],
        "A concentrated couple changes the internal moment across the section by the magnitude of the couple. It adds no transverse force, so the shear stays continuous. A transverse point force would instead cause a shear jump.",
        "F085 STAT 8.7 Graphical Method, Jumps and diagram steps",
    ),
    (
        "Unequal principal stresses act on planes at 20° and 110°. Which orientation carries maximum in-plane shear?",
        "65° from the same datum",
        ["45° from the same datum", "110° from the same datum", "20° from the same datum"],
        "Maximum in-plane shear lies 45° from a principal plane, so one such orientation is 20° + 45° = 65°. The 90° separation seen on Mohr's circle corresponds to 45° in the plate. A physical rotation of 90° would reach the other principal plane.",
        "F086 SOLID Transformation of Stresses and Strains, discussion after eq. 12",
    ),
    (
        "A stepped tie carries 15 kN tension throughout. Its elastic segments have lengths 400 and 300 mm and respective axial rigidities EA of 20 and 10 MN. What total extension results?",
        "0.75 mm",
        ["0.30 mm", "0.45 mm", "0.35 mm"],
        "Segments in series carry the same force, and their extensions add. In kN and mm, the extension is 15 × 400/20,000 + 15 × 300/10,000 = 0.30 + 0.45 = 0.75 mm. Adding the two rigidities before dividing would give an incorrect 0.35 mm.",
        "F087 SOLID Introduction to Elasticity eq. 8, Introduction to Composite Materials before eq. 2",
    ),
    (
        "A 900-mm pin-ended strut retains EI. What length increases its Euler load by a factor of 2.25?",
        "600 mm",
        ["400 mm", "1,350 mm", "2,025 mm"],
        "Euler load varies inversely with the square of length for unchanged end conditions and flexural rigidity. Divide 900 by √2.25 to get 600 mm. Dividing by 2.25 directly would assume inverse linear scaling.",
        "F088 SOLID Stresses in Beams, Buckling eq. 11",
    ),
    (
        "Shear crosses smoothly from positive to negative without a couple. If dM/dx = V, how does M behave?",
        "Local maximum, continuous moment",
        ["Local minimum, continuous moment", "Local maximum, discontinuous moment", "Local minimum, discontinuous moment"],
        "Positive shear makes the moment rise and negative shear makes it fall. The transition therefore gives a local maximum of signed moment. Without a concentrated couple there is no jump at the transition.",
        "F089 STAT 8.7 diagram slopes, 8.8 Integration Method step 5",
    ),
    (
        "A rod carries 120 MPa uniaxial tension. What normal stress acts on a plane 30° to its axis?",
        "30 MPa in tension",
        ["60 MPa in tension", "90 MPa in tension", "104 MPa in tension"],
        "The plane normal makes 60° with the load axis. The transformed normal stress is 120 cos² 60° = 30 MPa. Using the plane angle directly in the cosine would give 90 MPa.",
        "F090 SOLID Transformation of Stresses and Strains eq. 1",
    ),
    (
        "A 2 m rod fixed at one end has a 0.90 mm gap at the other. With α = 15 × 10⁻⁶/K, what uniform temperature rise just closes the gap?",
        "30 K",
        ["15 K", "45 K", "60 K"],
        "The rod can expand freely until contact. Divide the clearance by αL to get 0.90/(15 × 10⁻⁶ × 2,000) = 30 K. Using only half the length would double the predicted temperature rise.",
        "F091 SOLID Atomistic Basis of Elasticity eq. 7",
    ),
    (
        "A circular shaft twists uniformly at 0.020 rad/m. What engineering shear strain occurs 25 mm from its axis?",
        "500 microstrain",
        ["250 microstrain", "800 microstrain", "1,000 microstrain"],
        "Multiply the twist rate by the local radius in meters to get 0.020 × 0.025 = 0.00050, or 500 microstrain. Using a 50 mm diameter instead of the radius would double the strain.",
        "F092 SOLID Shear and Torsion eq. 10",
    ),
    (
        "Two initially unloaded elastic ties extend equally under a combined 60 kN. Their stiffnesses are 20 and 30 kN/mm. What loads do they carry respectively?",
        "24 kN and 36 kN",
        ["36 kN and 24 kN", "30 kN and 30 kN", "20 kN and 40 kN"],
        "Equal extension makes force proportional to each tie's stiffness. The common extension is 60/(20 + 30) = 1.2 mm, so the forces are 24 and 36 kN. Equal forces would stretch the softer tie more.",
        "F093 SOLID Trusses, Statically indeterminate trusses pp. 10-11, Introduction to Elasticity eq. 8",
    ),
    (
        "An isotropic elastic plate under plane stress has σx = +120 MPa and σy = -40 MPa. With E = 200 GPa, ν = 0.30 and no temperature change, what is its x strain?",
        "+660 microstrain",
        ["+540 microstrain", "+600 microstrain", "+800 microstrain"],
        "In plane stress the x strain is (σx - νσy)/E. Because the transverse stress is compressive, the numerator is 120 - 0.30 × (-40) = 132 MPa. Dividing by 200,000 MPa gives +660 microstrain, whereas omitting transverse stress gives +600.",
        "F094 SOLID Shear and Torsion eq. 4",
    ),
    (
        "An isotropic elastic alloy has E = 210 GPa and ν = 0.30. What shear modulus applies?",
        "80.8 GPa",
        ["150.0 GPa", "161.5 GPa", "52.5 GPa"],
        "For isotropic linear elasticity use G = E/[2(1 + ν)]. Substitution gives 210/[2(1 + 0.30)] = 80.8 GPa. Subtracting Poisson's ratio in the denominator would give 150.0 GPa.",
        "F095 SOLID Shear and Torsion eq. 5",
    ),
    (
        "A slender arm starts at +7 mrad slope. With curvature M/EI, its small-deflection curvature integral is -0.011 rad. What is the tip slope?",
        "-4 mrad",
        ["+4 mrad", "-11 mrad", "+18 mrad"],
        "The signed area gives the change in slope in small-deflection bending. Convert -0.011 rad to -11 mrad and add it to the starting slope, giving 7 - 11 = -4 mrad. Reporting -11 mrad alone would assume zero initial slope.",
        "F096 SOLID Beam Displacements eq. 3",
    ),
    (
        "At a beam web cut, V = 30 kN, Q = 90,000 mm³ and I = 45 million mm⁴. What average transverse shear stress acts across the 10 mm web thickness?",
        "6.0 MPa",
        ["3.0 MPa", "12.0 MPa", "60.0 MPa"],
        "Use the local web thickness b in the beam shear relation VQ/(Ib). Substitution gives 30,000 × 90,000/(45,000,000 × 10) = 6.0 N/mm², or 6.0 MPa. Omitting b would produce shear flow in N/mm.",
        "F097 SOLID Stresses in Beams eq. 12 and discussion",
    ),
    (
        "In small-deflection bending with upward curvature +0.025 m⁻¹, what strain occurs 20 mm above the neutral axis?",
        "500 microstrain in compression",
        ["500 microstrain in tension", "250 microstrain in tension", "250 microstrain in compression"],
        "For small deflections multiply curvature by the negative of the signed height. Here -0.020 × 0.025 = -0.00050, giving 500 microstrain in compression. Omitting the minus sign would place the upper fiber in tension.",
        "F098 SOLID Stresses in Beams eq. 2",
    ),
    (
        "A concentric bore has half the solid shaft's diameter. What fraction of polar area moment is lost?",
        "6.25% of the original",
        ["25.00% of the original", "75.00% of the original", "93.75% of the original"],
        "The removed disk's polar moment is proportional to the fourth power of its radius. The fraction lost is (1/2)⁴ = 1/16, or 6.25%. The 25% figure is the fraction of area removed.",
        "F099 SOLID Shear and Torsion eq. 12",
    ),
    (
        "An interior roller support under a continuous beam settles 2 mm without losing contact. Which compatibility condition applies?",
        "2 mm downward, no prescribed slope",
        ["Zero deflection, no prescribed slope", "2 mm downward, zero slope", "Zero deflection, zero slope"],
        "The beam follows the roller's prescribed 2 mm downward displacement while contact is maintained. A roller allows rotation, so setting the slope to zero would add a restraint. Zero deflection would ignore the settlement.",
        "F100 SOLID Beam Displacements, indeterminate supports following eq. 7",
    ),
]

CHECKS = [
    (20 + 90/2, 65),  # F086
    (15*400/20000 + 15*300/10000, .75),  # F087
    (900/sqrt(2.25), 600),  # F088
    (round(120*cos(radians(90-30))**2, 5), 30),  # F090
    (round(.90/(15e-6*2000), 5), 30),  # F091
    (.020*.025*1e6, 500),  # F092
    (60*20/(20+30), 24), (60*30/(20+30), 36),  # F093
    ((120-.30*(-40))/200000*1e6, 660),  # F094
    (round(210/(2*(1+.30)), 1), 80.8),  # F095
    (7 - .011*1000, -4),  # F096
    (30000*90000/(45e6*10), 6),  # F097
    (-.020*.025*1e6, -500),  # F098
    ((1/2)**4*100, 6.25),  # F099
]
