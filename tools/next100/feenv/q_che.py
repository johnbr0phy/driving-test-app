"""Original FE Environmental practice problems. Source tags refer to facts.py."""

from math import exp, log10

Q = [
    # Form 1
    (
        'An ideal stream buffer has pKa 6.4 and base-to-acid ratio 4. What is its approximate pH?',
        '7.0',
        ['5.8', '6.6', '7.8'],
        'Use pH = pKa + log₁₀(base/acid). The ratio is 4, so pH = 6.4 + 0.602, about 7.0. Reversing the ratio would place the pH below the pKa at 5.8.',
        'F074 [chem14] Henderson-Hasselbalch equation',
    ),
    (
        'Sulfur in dissolved sulfite, SO₃²⁻, becomes sulfur in sulfate, SO₄²⁻. How does its oxidation state change?',
        'From +4 to +6',
        ['From +6 to +8', 'From +6 to +4', 'From +2 to +4'],
        'Each oxygen contributes -2 and the ion totals -2. For sulfite, sulfur contributes -2 + 6 = +4. For sulfate it contributes -2 + 8 = +6. Ignoring the ion charge gives +6 and +8.',
        'F077 [chem42] Oxidation number rules',
    ),
    (
        'Dissolved dye follows -dC/dt = kC². Which straight-line plot gives a positive slope equal to k?',
        'Reciprocal concentration against time',
        ['Concentration squared against time', 'Natural log of concentration against time', 'Reciprocal time against concentration'],
        'Integrating gives 1/C = 1/C₀ + kt. Thus the reciprocal concentration rises along a straight line with slope k. A straight line for ln C would indicate first-order kinetics.',
        'F082 [chq] Table 12.2',
    ),
    # Form 2
    (
        'Free ions in runoff give a calcium carbonate ion product of 6 × 10⁻⁹. For Ksp = 3 × 10⁻⁹, which condition applies?',
        'Supersaturation favors precipitation',
        ['Undersaturation favors dissolution', 'Saturation permits equilibrium with calcite', 'Supersaturation favors dissolution'],
        'The ion product divided by Ksp is 2. A value above one gives a thermodynamic driving force toward solid formation. It does not establish how fast crystals will form.',
        'F075 [chem15] Predicting precipitation',
    ),
    (
        'A river dye has first-order loss constant 0.18/h. What percentage disappears in five hours without dilution?',
        '59.3%',
        ['40.7%', '83.5%', '90.0%'],
        'The surviving fraction is exp(-0.18 × 5) = 0.4066. Subtract from one for the lost fraction, about 59.3%. The product 0.18 × 5 gives the magnitude of the exponent. Treating it directly as a loss would give 90%.',
        'F081 [chq] First-order reactions',
    ),
    (
        'A solute with log₁₀ Kow = 2 equilibrates between 10 L water and 0.10 L octanol. Where does its mass reside?',
        'Water and octanol hold equal shares',
        ["Octanol holds 10 times the water's share", "Water holds 100 times the octanol's share", "Octanol holds 100 times the water's share"],
        'Kow = 100 means octanol concentration is 100 times water concentration. Octanol has 1/100 of the water volume. Their mass ratio is 100(0.10/10) = 1 despite the concentration difference.',
        'F087 [ub53] Octanol/water partition coefficient',
    ),
    # Form 3
    (
        'Ideal saturated CaF₂ in pure water gives 0.20 mmol/L calcium. Neglecting side reactions, what is Ksp?',
        '3.2 × 10⁻¹¹',
        ['8.0 × 10⁻¹²', '8.0 × 10⁻⁸', '1.6 × 10⁻¹¹'],
        'Each mole of dissolved salt yields two moles of fluoride. Calcium is 2.0 × 10⁻⁴ M and fluoride is 4.0 × 10⁻⁴ M. Multiplying calcium by fluoride squared gives 3.2 × 10⁻¹¹. A simple two-ion product misses the fluoride exponent.',
        'F076 [chem15] Solubility product',
    ),
    (
        'A solvent identified in runoff has structure CH₃C(=O)OCH₂CH₃. Which functional group identifies this compound?',
        'Carboxylic ester',
        ['Carboxylic acid', 'Simple ether', 'Aldehyde group'],
        'The carbonyl carbon is directly attached to an oxygen that continues to an ethyl group. That link identifies an ester. A carboxylic acid would have an OH group there, while a simple ether lacks the carbonyl.',
        'F080 [chem20] Carboxylic acids and esters',
    ),
    (
        'An Arrhenius plot of ln k against 1/T has slope -4,800 K. For R = 8.314 J/(mol K), what activation energy follows?',
        '39.9 kJ/mol',
        ['0.577 kJ/mol', '91.9 kJ/mol', '4.80 kJ/mol'],
        'The slope of a natural-log plot is -Ea/R. Thus Ea = 4,800 × 8.314 = 39,907 J/mol, about 39.9 kJ/mol. A factor of 2.303 applies when plotting a base-10 logarithm.',
        'F085 [chx] Activation energy and Arrhenius equation',
    ),
    # Form 4
    (
        'For 2HCO₃⁻ + Ca²⁺ → CaCO₃ + CO₂ + H₂O, how much calcium carbonate can 1.8 mmol bicarbonate yield with excess calcium?',
        '0.90 mmol',
        ['0.60 mmol', '1.80 mmol', '3.60 mmol'],
        'The equation consumes two moles of bicarbonate for one mole of solid calcium carbonate. With enough calcium available, 1.8/2 = 0.90 mmol can form. A mole-for-mole estimate assigns all the carbon to the solid, leaving none for carbon dioxide.',
        'F078 [chem43] Stoichiometric factors',
    ),
    (
        'For r = k[A]²[B] at fixed k, how does tripling [A] and halving [B] change the rate?',
        'It becomes 4.5 times as large',
        ['It becomes 1.5 times as large', 'It becomes 2.25 times as large', 'It becomes 6 times as large'],
        'Tripling A multiplies its squared term by nine. Halving B multiplies the other term by 0.5, giving 9 × 0.5 = 4.5. A factor of 1.5 would treat A as first order.',
        'F084 [chl] Rate laws and reaction order',
    ),
    (
        'Inert gas mole fraction falls from 20% at 2 atm to 10% at 3 atm. At constant temperature, how does dissolved equilibrium concentration change?',
        'Falls by 25%',
        ['Falls by 50%', 'Rises by 50%', 'Rises by 33%'],
        "The gas starts at 0.20 × 2 = 0.40 atm partial pressure and ends at 0.10 × 3 = 0.30 atm. Henry's law gives a concentration ratio of 0.30/0.40 = 0.75. Using total pressure alone misses the change in composition.",
        "F086 [chp] Gas solubility and Henry's law",
    ),
]

CHECKS = [
    (round(6.4+log10(4),1), 7),  # F074
    ((-2+3*2,-2+4*2), (4,6)),  # F077
    (6e-9/3e-9, 2),  # F075
    (round(100*(1-exp(-.18*5)),1), 59.3),  # F081
    (10**2*.10/10, 1),  # F087
    (round(.0002*(.0004)**2,14), 3.2e-11),  # F076
    (round(4800*8.314/1000,1), 39.9),  # F085
    (1.8/2, .9),  # F078
    (3**2*.5, 4.5),  # F084
    (round(100*(1-.1*3/(.2*2))), 25),  # F086
]
