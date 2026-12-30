"""BCSP CSP practice. Occupational Health and Applied Science."""

CHECKS = [
    (100*(2/4+(90/60)/2), 125),  # SCI-001
    (round((12/80)/(6/120),1), 3),  # SCI-003
    (round(23*.50*.80,1), 9.2),  # SCI-004
    (900*4/12+320, 620),  # SCI-005
    (round(12/20+18/60,2), .90),  # SCI-006
    ( (30/(40-30))/(20/(60-20)), 6),  # SCI-008
    ((140-100)*.20, 8),  # SCI-010
    ((5+5+20)/3, 10),  # SCI-011
    ((36*2+12*3+0*3)/8, 13.5),  # SCI-012
    (20/400*100, 5),  # SCI-013
    (500*.3, 150),  # SCI-014
    (30*20*2-150, 1050),  # SCI-015
    (18/600*1000, 30),  # SCI-018
    (round(3.14*(6/2)**2*10,1), 282.6),  # SCI-020
]

Q = [
    # Practice form 1
    (
        "A machinist spends two hours at 95 dBA and 90 minutes at 100 dBA. Other noise stays below 80 dBA. What is OSHA's daily dose?",
        '125%', ['75%', '100%', '150%'],
        'The OSHA reference durations are four hours at 95 dBA and two at 100 dBA. The exposures contribute one half and three quarters of a dose, totaling 125 percent.',
        'F603 29 CFR 1910.95 Appendix A and Table G-16a',
    ),
    (
        'Which sample permits a gas-volume conversion from mg/m³ to ppm using 24.45 liters per mole?',
        'Gas at 25 °C and 1 atm', ['Gas at 0 °C and 1 atm', 'Dust at 25 °C and 1 atm', 'Dust at 0 °C and 1 atm'],
        'The molar volume of 24.45 liters applies to an ideal gas at 25 degrees Celsius and one atmosphere. It does not convert the mass concentration of solid particles to a gas volume fraction.',
        'F610 CCOHS Converting Occupational Exposure Limits, Conversion basis',
    ),
    ("Over one year, 12 of 80 packers and 6 of 120 clerks develop strains. What is the packer-to-clerk risk ratio?",
     "3.0",
     ["2.0", "1.5", "0.5"],
     "The incidence proportions are 0.15 for packers and 0.05 for clerks. Dividing the two risks gives three. Comparing case counts alone would give two.",
     "F616 CDC Principles of Epidemiology lesson 3 section 5, Risk ratio"),
    (
        'NIOSH lift multipliers are 0.50 for reach, 0.80 for frequency and one elsewhere. What weight limit results?',
        '9.2 kg', ['11.5 kg', '14.95 kg', '18.4 kg'],
        'The revised equation multiplies the 23 kg load constant by each multiplier. Using just the horizontal multiplier gives 11.5 kg and misses the frequency adjustment.',
        'F621 CCOHS NIOSH Lifting Equation, Calculating RWL',
    ),
    (
        'A 900 ft² berm receives four inches of rain. Including a 320 ft³ spill, what capacity is needed?',
        '620 cubic feet', ['395 cubic feet', '680 cubic feet', '920 cubic feet'],
        'Convert four inches to one third of a foot and multiply by 900 square feet. Add the resulting 300 cubic feet to the spill volume.',
        'F630 EPA SPCC Single Vertical Tank worksheet step 4',
    ),
    # Practice form 2
    (
        "Two additive vapors average 12 and 18 ppm over eight hours. Their limits are 20 and 60 ppm, respectively. What is OSHA's mixture index?",
        '0.90', ['0.38', '1.10', '1.50'],
        'Add each concentration divided by its own limit. The fractions 0.60 and 0.30 total 0.90. Dividing combined concentrations by combined limits would mask the different limits.',
        'F609 29 CFR 1910.1000(d)(2)',
    ),
    (
        'What two details should accompany a reported inhalation LC50 to support comparisons across studies?',
        'Test species and exposure duration', ['Test species and oral dose', 'Body mass and oral dose', 'Body mass and exposure duration'],
        'LC50 refers to airborne concentration under stated test conditions. The species and duration matter when interpreting that value. An oral dose per unit mass describes a different endpoint.',
        'F614 CCOHS LD50 and LC50, Definitions',
    ),
    (
        'An unmatched study finds exposure in 30 of 40 cases and 20 of 60 controls. What is the odds ratio?',
        '6.0', ['2.25', '1.5', '0.17'],
        'Exposure odds are 30 divided by 10 among cases and 20 divided by 40 among controls. Divide those odds to obtain six. Using proportions instead gives a different comparison.',
        'F617 CDC Principles of Epidemiology lesson 3 section 5, Odds ratio',
    ),
    (
        "Which handling task falls outside the revised NIOSH lifting equation's scope even with good footing and adequate space?",
        'Seated lift of a light carton', ['Waist-level lift with poor handles', 'Shelf lift with a 40 cm reach', 'Standing lift with a 20-degree turn'],
        "The equation excludes seated lifting. Grip, reach and asymmetry have multipliers for otherwise eligible standing tasks within the model's limits.",
        'F623 CCOHS NIOSH Lifting Equation, Assessing Relevant Handling Factor, Applicability',
    ),
    (
        'Opposing pressures of 140 and 100 kPa act uniformly on a 0.20 m² panel. What net force results?',
        '8.0 kN', ['2.0 kN', '28.0 kN', '48.0 kN'],
        'Subtract opposing pressures before multiplying by panel area. The 40 kPa difference over 0.20 square meters gives eight kilonewtons. Using 140 kPa alone would ignore the opposing force.',
        'F626 NASA Glenn Air Pressure, Magnitude of Pressure Force',
    ),
    # Practice form 3
    ("One ear worsens by 2, 5, 5 and 20 dB at 1000, 2000, 3000 and 4000 Hz respectively. Which average determines an unadjusted OSHA standard threshold shift?",
     "10 dB",
     ["15 dB", "8 dB", "30 dB"],
     "Average the changes at the three specified frequencies in that ear. Ten decibels meets the standard threshold shift criterion. The sum without division would be 30 dB.",
     "F605 29 CFR 1910.95(g)(10)"),
    (
        'Two hours at 36 ppm precede three at 12 ppm and three at zero. What is the eight-hour average?',
        '13.5 ppm', ['16.0 ppm', '21.6 ppm', '24.0 ppm'],
        'The weighted total is 108 ppm-hours. Divide by eight hours, including the zero-exposure time. Dividing by just five hours gives 21.6 ppm.',
        'F608 29 CFR 1910.1000(d)(1)',
    ),
    (
        'Twenty of 400 workers have wrist pain, including eight new cases. What is the point prevalence?',
        '5 percent', ['2 percent', '3 percent', '7 percent'],
        'Point prevalence counts all current cases. Twenty divided by 400 gives five percent. Restricting the numerator to new cases would leave out 12 workers still affected.',
        'F619 CDC Principles of Epidemiology lesson 3 section 2, Prevalence',
    ),
    (
        'A 500 N force acts with 0.3 m perpendicular offset on a 0.8 m lever. What torque results?',
        '150 N·m', ['250 N·m', '400 N·m', '550 N·m'],
        'Multiply force by the perpendicular distance to its line of action. The 0.3 m moment arm gives 150 newton meters, while 0.8 m is the full lever length.',
        'F627 NASA Glenn Torque, Moment',
    ),
    (
        'A rectangular berm measures 30 by 20 by 2 feet inside. Other tanks displace 150 ft³. What volume remains?',
        '1,050 cubic feet', ['1,200 cubic feet', '1,350 cubic feet', '900 cubic feet'],
        'The berm encloses 1,200 cubic feet before displacement. Subtract the 150 cubic feet occupied by other tanks to find usable space.',
        'F629 EPA SPCC Multiple Horizontal Tanks worksheet steps 1 and 3',
    ),
    # Practice form 4
    (
        'Eight-hour noise averages 87 dBA unprotected and 77 dBA protected. Which OSHA hearing conservation comparison applies?',
        '87 dBA against 85 dBA', ['77 dBA against 85 dBA', '87 dBA against 90 dBA', '77 dBA against 90 dBA'],
        'General industry program enrollment uses the unattenuated exposure and an action level of 85 dBA. The hearing protector estimate cannot reduce the exposure used for this decision.',
        'F601 29 CFR 1910.95(c)',
    ),
    (
        'Instantaneous sampling is infeasible for an OSHA Table Z-1 ceiling. Which averaging period applies instead?',
        '15 minutes', ['30 minutes', '60 minutes', '8 hours'],
        'Use a 15-minute time-weighted value when instantaneous monitoring is infeasible. An eight-hour average can dilute a brief exposure above the ceiling.',
        'F607 29 CFR 1910.1000(a)(1)',
    ),
    (
        'A rolling workforce records 18 new shoulder injuries over 600 person-years at risk. What is the incidence per 1,000 person-years?',
        '30 cases', ['3 cases', '18 cases', '33 cases'],
        'Divide new cases by total time at risk and multiply by 1,000. The resulting rate accounts for unequal follow-up across workers.',
        'F618 CDC Principles of Epidemiology lesson 3 section 2, Incidence rate',
    ),
    (
        'New handles improve grip without changing hand positions. Which NIOSH lifting multiplier directly reflects the change?',
        'Coupling multiplier', ['Asymmetry multiplier', 'Horizontal multiplier', 'Distance multiplier'],
        'Coupling reflects the quality of the hand grip. Horizontal reach and vertical travel depend on the hand locations and path, which are unchanged.',
        'F624 CCOHS NIOSH Lifting Equation, Calculating RWL, CM AM and DM',
    ),
    (
        'A cylindrical tank measures six feet across and ten feet high inside. Using pi of 3.14, what volume fits?',
        '282.6 cubic feet', ['188.4 cubic feet', '376.8 cubic feet', '1,130.4 cubic feet'],
        'The radius is half the diameter, or three feet. Multiply 3.14 by three squared and then by ten. Squaring the diameter directly would quadruple the result.',
        'F632 EPA SPCC Single Vertical Tank worksheet step 2',
    ),
]
