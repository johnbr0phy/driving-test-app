from math import pi

Q = [
    # Form 1
    ("A 5-in-OD, 3-in-ID tube carries 100 kip concentric tension. What's the average stress?", "7.96 ksi tension", ["5.09 ksi tension", "14.15 ksi tension", "31.83 ksi tension"], "The wall area is π(5² − 3²)/4 = 12.57 in². Divide the axial force by that area to get 7.96 ksi away from discontinuities.", "F033 ISTR text lines 37-40, Axial normal stress"),
    ("Parallel 12 and 16 kN/mm ties extend equally under 84 kN. What does the stiffer carry?", "48 kN tension", ["36 kN tension", "42 kN tension", "63 kN tension"], "Equal extension makes force proportional to stiffness. The stiffer tie takes 16/(12 + 16) of 84 kN, or 48 kN.", "F037 IAXL text lines 13-16 + IAXL text lines 26-32, Force balance and compatibility"),
    ("An upright rectangular bar, actually 2×6 inches, turns flat. How does its centroidal horizontal second moment change?",
     "Falls to one ninth",
     ["Falls to one third", "Triples in value", "Increases ninefold"],
     "The vertical dimension enters as a cube in bh³/12. Turning the bar changes the moment from 2 × 6³/12 = 36 in⁴ to 6 × 2³/12 = 4 in⁴.",
     "F041 IFRM PDF p. 2, Rectangle area moment"),
    ("Perfectly bonded equal-area layers have centroids 2 and 6 mm high. Upper modulus is triple the lower. Pure-bending neutral-axis height?",
     "5.0 mm",
     ["4.0 mm", "3.0 mm", "4.5 mm"],
     "Transform the upper layer to three times the lower layer's area. Its greater stiffness moves the centroid to (2 + 3 × 6)/(1 + 3) = 5 mm.",
     "F045 IBEND text lines 66-74, Composite bending"),
    ("A straight 3 m pinned column has EI=54 kN·m². What's its Euler load?", "59.2 kN", ["177.7 kN", "14.8 kN", "236.9 kN"], "Both ends are pinned, so the effective length is 3 m. The ideal elastic buckling load is π² × 54/3² ≈ 59.2 kN.", "F049 IBUCK text lines 28-36, Euler critical load"),
    # Form 2
    ("A blank compresses uniformly from 60 to 42 mm. What's its true axial strain?",
     "−0.357",
     ["−0.300", "−0.429", "−0.155"],
     "Use the natural logarithm of final over initial height. The value ln(42/60) ≈ −0.357 carries a negative sign because the blank shortens.",
     "F034 IFRM PDF p. 1 + IMAT text lines 11-13, True and engineering strain"),
    ("An unrestrained 30 ft rail cools 50°F. For α=0.0000065/°F, what's the length change?", "0.117 in contraction", ["0.117 in expansion", "0.00975 in contraction", "0.00975 in expansion"], "Convert 30 ft to 360 in first. Multiplying 360 × 0.0000065 × (−50) gives −0.117 in, indicating contraction.", "F038 IAXL text lines 34-36, Free thermal expansion"),
    ("A flange has A=4 in² and centroidal I=3 in⁴. What's I about a parallel axis 5 in away?", "103 in⁴", ["100 in⁴", "23 in⁴", "28 in⁴"], "The parallel-axis addition is area times distance squared, or 4 × 5² = 100 in⁴. Include the flange's own 3 in⁴ for a total of 103 in⁴.", "F042 IFRM PDF p. 2, Parallel axis theorem"),
    ("One screw row transfers 140 lbf/in. Each screw allows 420 lbf. What's maximum uniform spacing?", "3.0 in on center", ["1.5 in on center", "6.0 in on center", "0.33 in on center"], "One screw carries the shear flow times its pitch. Limiting that product to 420 lbf gives 420/140 = 3 in between centers.", "F046 ISHEAR text lines 26-31, Built-up beam shear flow"),
    ("A straight steel tube post stands 2.5 m tall, fixed at its base and free at the top. It is 80 mm outside and 70 mm inside diameter. E is 200 GPa and yield strength is 250 MPa. Required factors are 2.5 on elastic buckling and 1.67 on yield. What centered load is allowed?",
     "26 kN",
     ["105 kN", "66 kN", "176 kN"],
     "The section has I = π(80⁴ − 70⁴)/64 = 832,000 mm⁴ and an area of 1,178 mm². A free top doubles the effective length to 5 m, so the buckling load is 65.7 kN and the allowable is 26 kN. Yield would allow 176 kN, so buckling governs. Using the 2.5 m height gives 105 kN.",
     "F050 IFRM PDF p. 2, Effective length factors + F049 IBUCK text lines 28-36, Euler critical load + F033 ISTR axial stress"),
    # Form 3
    ("A replacement tie doubles length with 80% of original modulus. What area preserves axial stiffness?", "2.50 times original", ["1.60 times original", "0.40 times original", "1.25 times original"], "Stiffness is EA/L. Doubling length requires twice the axial rigidity, so area must increase by a factor of 2/0.80 = 2.50.", "F035 IAXL text lines 12-16, Axial stiffness"),
    ("Free expansion is 0.85 mm. Rigid stops allow 0.35 mm. What elastic shortening develops?", "0.50 mm", ["0.35 mm", "0.85 mm", "1.20 mm"], "The first 0.35 mm closes the clearance without loading the rod. The stops suppress the remaining 0.85 − 0.35 = 0.50 mm through elastic compression.", "F039 IAXL text lines 38-46 + IFRM PDF p. 1, Combined thermal and elastic displacement"),
    ("A beam rests on supports A and B, 10 ft apart, and overhangs 4 ft past B. The 10 ft span carries 1.5 kip/ft and the overhang tip carries 3 kip, both downward. Allowable bending stress is 22 ksi either way. What section modulus is required?",
     "7.2 in³",
     ["6.5 in³", "10.2 in³", "16.8 in³"],
     "Moment at B is 3 × 4 = 12 kip·ft, which reduces the reaction at A to 7.5 − 1.2 = 6.3 kip. Shear is zero 4.2 ft from A, where the moment is 6.3²/(2 × 1.5) = 13.23 kip·ft. That exceeds 12 kip·ft and governs. Dividing 13.23 × 12 = 158.8 kip·in by 22 ksi gives 7.2 in³.",
     "F043 IBEND text lines 60-65, Elastic section modulus + F134 MM25 text lines 5-13 and MM20 moment balance + IFRM shear and moment relations"),
    ("A thin web has V=18 kN, Q=24,000 mm³, I=3,600,000 mm⁴ and t=6 mm. What's local transverse shear stress?", "20 MPa", ["120 MPa", "10 MPa", "30 MPa"], "Compute the shear flow first. VQ/I gives 18,000 × 24,000/3,600,000 = 120 N/mm. Dividing by the 6 mm thickness gives 20 N/mm².", "F047 ISHEAR text lines 29-31 + IFRM PDF p. 1, Transverse shear stress"),
    ("Two aligned rigid 1-m links have pinned ends, one sliding axially. What central hinge torsional stiffness gives 60 kN critical compression?",
     "30 kN·m/rad",
     ["15 kN·m/rad", "60 kN·m/rad", "120 kN·m/rad"],
     "For small hinge rotation the critical load is 4K/L with total length L = 2 m. Solve for torsional stiffness K = 60 × 2/4 = 30 kN·m/rad.",
     "F051 IBUCK text lines 15-26, Spring-stabilized rigid links"),
    # Form 4
    ("Two segments have EA=600 kip each, with 4 kip tension over 9 in and 3 kip compression over 8 in. Net extension?",
     "0.020 in longer",
     ["0.010 in longer", "0.060 in longer", "0.100 in longer"],
     "Assign compression a negative sign. Summing the changes gives (4 × 9 − 3 × 8)/600 = 0.020 in of extension.",
     "F036 IAXL text lines 21-25, Axial superposition"),
    ("A 400 mm steel rod of 500 mm² area joins a 300 mm aluminum rod of 900 mm² end to end between rigid walls. Moduli are 200 and 70 GPa, and expansion coefficients are 12 and 23×10⁻⁶/°C. From a stress-free fit both warm by 40°C. What compressive stress develops in the steel?",
     "107 MPa",
     ["96 MPa", "59 MPa", "44 MPa"],
     "Free expansion would be 40 × (12×10⁻⁶ × 400 + 23×10⁻⁶ × 300) = 0.468 mm. Combined flexibility is 400/(200,000 × 500) + 300/(70,000 × 900) = 8.762×10⁻⁶ mm/N. The common force is 53.4 kN, or 107 MPa over 500 mm². Treating the steel as fully restrained by itself gives 96 MPa, because it ignores the aluminum pushing on it.",
     "F040 IAXL text lines 34-40 + IAXL text lines 45-49 + IFRM PDF p. 1, Restrained thermal stress + F036 IAXL text lines 21-25, Axial superposition"),
    ("A flexure under 80 N·m bends to 2.5 m radius. What EI does linear bending predict?", "200 N·m²", ["32 N·m²", "80 N·m²", "500 N·m²"], "The curvature is 1/2.5 = 0.40 per meter. From curvature = M/(EI), the rigidity is 80/0.40 = 200 N·m².", "F044 IBEND text lines 40-42, Moment and curvature"),
    ("A 1.2 m cantilever with EI of 90 kN·m² carries 2 kN/m over its full length and 1.5 kN at the tip, both downward. A rigid stop sits 8 mm below the unloaded tip. What upward force does the stop exert?",
     "1.15 kN",
     ["2.40 kN", "0.25 kN", "2.65 kN"],
     "Without the stop, the distributed load gives 2 × 1.2⁴/(8 × 90) = 5.76 mm and the tip load 1.5 × 1.2³/(3 × 90) = 9.60 mm. The 15.36 mm total exceeds the gap by 7.36 mm. The stop force must cancel that, so it is 3 × 90 × 0.00736/1.2³ = 1.15 kN. Ignoring the gap gives 2.40 kN.",
     "F048 IFRM PDF p. 3, Beam deflection, tip force and uniform load + IAXL superposition and compatibility"),
    ("Plane A has triple B's EI and double its effective length. Which Euler mode governs, and by how much?", "A at 75% of B", ["B at 75% of A", "A at 67% of B", "B at 67% of A"], "Compare rigidity divided by effective length squared in each plane. The A-to-B load ratio is 3/2² = 0.75, so mode A buckles first.", "F052 IFRM PDF p. 2, Critical load by direction"),
]


CHECKS = [
    # LOD-010
    (round(pi ** 2 * 200e3 * pi * (80 ** 4 - 70 ** 4) / 64 / 5000 ** 2 / 2.5 / 1000), 26),
    # LOD-013
    (round(max((1.5 * 10 / 2 - 3 * 4 / 10) ** 2 / (2 * 1.5), 3 * 4) * 12 / 22, 1), 7.2),
    # LOD-017
    (round(40 * (12e-6 * 400 + 23e-6 * 300) / (400 / (200e3 * 500) + 300 / (70e3 * 900)) / 500), 107),
    # LOD-019
    (round((2 * 1.2 ** 4 / (8 * 90) + 1.5 * 1.2 ** 3 / (3 * 90) - 0.008) * 3 * 90 / 1.2 ** 3, 2), 1.15),
]
