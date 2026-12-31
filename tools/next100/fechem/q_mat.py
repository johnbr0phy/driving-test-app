from math import log

Q = [
    # Form 1
    (
        "A 2 m rod carries 90 MPa axial tension. With E = 180 GPa, what elastic extension follows?",
        "1.00 mm", ["0.50 mm", "2.00 mm", "0.25 mm"],
        "The axial strain is 90/180,000 = 0.0005 when both stresses use MPa. Multiplying by the original 2000 mm length gives 1 mm of extension. The strain alone has no length unit.",
        "F029 University Physics Volume 1 12.3 Young's modulus",
    ),
    (
        "Zinc and steel are electrically connected in seawater. Which roles explain the protection of steel?",
        "Zinc acts as anode and steel as cathode", ["Steel acts as anode and zinc as cathode", "Both surfaces act as sacrificial anodes", "Both surfaces act as protected cathodes"],
        "More active zinc oxidizes at the anode and supplies electrons to the steel. This cathodic protection consumes zinc while reducing attack on steel.",
        "F033 Chemistry 2e 17.6 cathodic protection",
    ),
    # Form 2
    (
        "A specimen stretches uniformly from 80 to 100 mm. What is its true axial strain?",
        "0.223", ["0.250", "0.200", "0.097"],
        "True strain is the natural logarithm of the length ratio, ln(100/80) = 0.223. Extension divided by original length gives engineering strain, 0.250.",
        "F030 DoITPoMS Mechanical Testing of Metals True and Nominal Stresses and Strains",
    ),
    (
        "Aligned fibers occupy 40% by volume. Fiber and matrix moduli are 100 and 5 GPa. What is the equal-strain axial modulus?",
        "43 GPa", ["62 GPa", "52.5 GPa", "8.1 GPa"],
        "Equal strain gives the volume-weighted modulus 0.40 × 100 + 0.60 × 5 = 43 GPa. Interchanging the two volume fractions gives 62 GPa.",
        "F034 DoITPoMS Mechanics of Fibre-reinforced Composites axial stiffness, Rule of Mixtures",
    ),
    # Form 3
    (
        "A sample creeps under constant true stress and temperature. Which behavior identifies secondary creep?",
        "Strain grows at a steady rate", ["Strain rises at a decreasing rate", "Strain rises at an increasing rate", "Strain stays at its initial value"],
        "During ideal secondary creep the strain rate is constant and positive. The strain continues to grow even though its rate no longer changes.",
        "F031 DoITPoMS Creep Deformation of Metals General Steady State Creep Law",
    ),
    (
        "An amorphous polymer is heated through its glass transition. What should a dynamic stiffness measurement show?",
        "A sharp modulus drop at a frequency-dependent temperature", ["A sharp modulus rise at a frequency-dependent temperature", "A sharp modulus drop at a fixed temperature across frequencies", "A sharp modulus rise at a fixed temperature across frequencies"],
        "The polymer softens as it crosses the glass transition, so its modulus falls. The temperature where that change appears depends on the frequency of the measurement.",
        "F035 DoITPoMS The Glass Transition in Polymers measurement of the glass transition",
    ),
    # Form 4
    (
        "A hydrostatic pressure increase of 30 MPa acts on a solid with bulk modulus 60 GPa. What small volume change follows?",
        "A decrease of 0.050%", ["An increase of 0.050%", "A decrease of 0.500%", "An increase of 0.500%"],
        "The fractional volume change is −30/60,000 = −0.0005 with both pressures in MPa. Expressed as a percentage, the volume falls by 0.050%.",
        "F032 University Physics Volume 1 12.3 bulk modulus",
    ),
    ("Which surface layer gives chromium-bearing stainless steel its corrosion resistance in air?",
     "Chromium-rich oxide film",
     ["Iron-rich carbonate film", "Chromium carbide coating", "Iron sulfide coating"],
     "Chromium forms a thin protective oxide that impedes further corrosion of the iron. This is passivation, distinct from electrically attaching a sacrificial metal.",
     "F036 Chemistry 2e 17.6 passivation"),
]

CHECKS = [
    (90/180000*2000, 1),  # F029
    (round(log(100/80),3), .223),  # F030
    (30/60000*100, .05),  # F032
    (.4*100+.6*5, 43),  # F034
]
