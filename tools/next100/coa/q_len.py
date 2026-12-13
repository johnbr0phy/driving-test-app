CAT = "coaLensometry"; SEG = "LEN"
CHECKS = [(3.50 - 1.00, 2.5)]
Q = [
("What is the first step when using a manual lensmeter?",
 "Focus the eyepiece", ["Center the lens on the stop", "Mark the optical center", "Read the sphere power"],
 "The eyepiece is focused for the user's own eye before any lens is measured.",
 "F075 CEHJ 2016 caring for a lensmeter"),
("On a lensmeter, all the target lines come into focus at one power setting. What kind of lens is it?",
 "Spherical lens", ["Cylindrical lens", "Prismatic lens", "Bifocal lens"],
 "If all lines focus at one setting the lens is spherical. Lines that focus at two settings show cylinder.",
 "F077 CEHJ 2016 caring for a lensmeter"),
("On a lensmeter the mires are displaced toward the nose. What prism is this?",
 "Base-in prism", ["Base-out prism", "Base-up prism", "Base-down prism"],
 "Mires displaced toward the nose show base-in prism. Mires displaced upward show base-up prism.",
 "F233 Moran technician curriculum 2025: Lensometry"),
("On the same set of lines, a lens reads +1.00 at distance and +3.50 through the bifocal segment. What is the add?",
 "+2.50", ["+3.50", "+4.50", "+1.25"],
 "The add is the difference between the segment reading and the distance reading: +3.50 minus +1.00 is +2.50.",
 "F234 Moran technician curriculum 2025: Lensometry"),
]
