Q = [
    (
        "Maternal treponemal testing and RPR are reactive. Which newborn test and specimen does CDC recommend?",
        "Quantitative RPR on neonatal serum",
        ["Quantitative VDRL on neonatal serum", "Quantitative RPR on cord blood", "Quantitative VDRL on cord blood"],
        "Match the mother's RPR with a quantitative RPR on the infant's serum. Cord blood can produce misleading results through maternal contamination or interference from cord tissue.",
        "F224 SG 2021, Congenital syphilis, matched neonatal serology",
    ),
    (
        "A newborn receives erythromycin eye ointment after cesarean birth. Which infection does this prophylaxis target?",
        "Gonococcal conjunctivitis",
        ["Chlamydial conjunctivitis", "Herpetic keratitis", "Staphylococcal blepharitis"],
        "US guidance recommends erythromycin prophylaxis in both eyes to prevent gonococcal eye disease. This applies after cesarean and vaginal births.",
        "F222 SG 2021, Prevention of gonococcal ophthalmia neonatorum",
    ),
    (
        "After prenatal HIV exposure, which interval from birth does the US panel prefer for starting newborn antiretrovirals?",
        "Within 6 hours",
        ["Within 12 hours", "Within 24 hours", "Within 48 hours"],
        "Begin indicated infant antiretrovirals as close to birth as possible, preferably within six hours. Arrange administration promptly as part of immediate newborn care.",
        "F226 HIVPER 2026, Panel recommendations, prenatal or intrapartum exposure",
    ),
    (
        "After maternal chlamydial infection, which day of onset fits the typical window for newborn conjunctivitis from that organism?",
        "Day 9",
        ["Day 1", "Day 3", "Day 21"],
        "CDC describes typical onset five to twelve days after birth. Affected infants need prompt evaluation because timing alone cannot identify the organism.",
        "F221 SG 2021, Chlamydial infections among neonates, ophthalmia",
    ),
    (
        "A newborn has gonococcal ophthalmia. Which additional conditions should the team assess for as signs of dissemination?",
        "Meningitis and joint infection",
        ["Otitis and sinusitis", "Bronchiolitis and enteritis", "Nephritis and myocarditis"],
        "Gonococcal infection can spread beyond the eye. CDC advises assessment for systemic disease, including sepsis, joint infection and meningitis.",
        "F223 SG 2021, Gonococcal ophthalmia, other management",
    ),
    ("A newborn has perinatal HIV exposure. Which diagnostic test does the US panel recommend for this newborn?",
     "HIV RNA by NAT",
     ["HIV antibody screen", "HIV antigen-antibody test", "CD4 lymphocyte count"],
     "The US panel recommends virologic testing with an HIV RNA or DNA nucleic acid test. Confirm a positive result promptly with repeat virologic testing.",
     "F227 HIVNAT 2026, Panel recommendations, infant virologic diagnosis and confirmation"),
    (
        "Maternal TP-PA and RPR are reactive, with delivery RPR 1:4. What minimum newborn serum RPR suggests highly probable congenital syphilis?",
        "1:16",
        ["1:2", "1:8", "1:32"],
        "A neonatal titer at least fourfold the maternal delivery titer meets one CDC criterion, giving 1:16 here. Compare quantitative serum RPR results, preferably from the same laboratory. Lower ratios cannot exclude infection.",
        "F225 SG 2021, Congenital syphilis, scenario 1, quantitative titers",
    ),
    (
        "A newborn has suspected early-onset sepsis without meningitis or healthcare-associated risks. Which empiric antibiotic pair is typical?",
        "Ampicillin and an aminoglycoside",
        ["Vancomycin and an aminoglycoside", "Ampicillin and a macrolide", "Vancomycin and a macrolide"],
        "Open RN describes ampicillin plus an aminoglycoside as common initial coverage in this setting. Begin urgent treatment under local orders and reassess as results return.",
        "F229 H20_5 2025, Nursing Management, empiric coverage",
    ),
]

# F225. The denominator of the paired neonatal RPR titer must be at least four times 4.
CHECKS = [(4 * 4, 16)]
