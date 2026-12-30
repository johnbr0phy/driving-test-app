Q = [
    # Form 1
    (
        "A dilute buffer needs pH 5.40 using a weak acid of pKa 4.80. What conjugate-base-to-acid ratio is required?",
        "3.98 to 1", ["0.25 to 1", "1.82 to 1", "0.55 to 1"],
        "The pH exceeds pKa by 5.40 − 4.80 = 0.60. The base-to-acid ratio is 10^0.60, about 3.98. Using the natural exponential would give 1.82 instead.",
        "F037 Chemistry 2e 14.6 Henderson-Hasselbalch equation",
    ),
    (
        "In H₂PO₄⁻, hydrogen has oxidation number +1. What is the oxidation number of phosphorus?",
        "+5", ["+7", "+3", "−5"],
        "The two hydrogen atoms contribute +2 and the four oxygens contribute −8. The total must be −1, so phosphorus contributes +5. Omitting hydrogen would give +7.",
        "F041 Chemistry 2e 4.2 oxidation numbers",
    ),
    (
        "Which interaction stabilizes both alpha helices and beta sheets in a protein backbone?",
        "Hydrogen bonds between peptide groups", ["Ionic attractions between side chains", "Disulfide bridges between cysteines", "Covalent bonds between adjacent residues"],
        "Backbone carbonyl and N–H groups form the hydrogen bonds that stabilize these secondary structures. Covalent peptide bonds connect residues along the chain.",
        "F045 Biology 2e 3.4 secondary structure",
    ),
    # Form 2
    (
        "A 25 mL sample of H₂A needs 30 mL of 0.20 M NaOH for complete neutralization. What is the acid molarity?",
        "0.12 mol/L", ["0.24 mol/L", "0.48 mol/L", "0.083 mol/L"],
        "The base supplies 0.030 × 0.20 = 0.006 mol of hydroxide. Each mole of diprotic acid consumes two moles of hydroxide, giving 0.003 mol of acid in 0.025 L. Dividing yields 0.12 mol/L.",
        "F038 Chemistry 2e 4.5 titration analysis",
    ),
    (
        "For 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, which reactant is the reducing agent, and why?",
        "I⁻ because it loses electrons", ["Fe³⁺ because it loses electrons", "I⁻ because it gains electrons", "Fe³⁺ because it gains electrons"],
        "Each iodide ion gives up one electron as it becomes part of neutral iodine. The electron donor is the reducing agent. Iron(III) accepts those electrons and is reduced.",
        "F042 Chemistry 2e 4.2 oxidation-reduction reactions",
    ),
    (
        "What are the net ATP and NADH yields when glycolysis converts one glucose molecule to two pyruvates?",
        "2 ATP and 2 NADH", ["4 ATP and 2 NADH", "2 ATP and 1 NADH", "4 ATP and 1 NADH"],
        "Glycolysis produces four ATP after investing two, leaving a net gain of two. Oxidation of the two three-carbon intermediates also produces two NADH per glucose.",
        "F046 Biology 2e 7.2 outcomes of glycolysis",
    ),
    # Form 3
    (
        "A salt has Qsp = 6×10⁻⁸ and Ksp = 2×10⁻⁸. What ratio and tendency describe the dilute solution?",
        "Qsp/Ksp = 3, precipitation favored", ["Qsp/Ksp = 3, dissolution favored", "Qsp/Ksp = ⅓, precipitation favored", "Qsp/Ksp = ⅓, dissolution favored"],
        "The ionic product is three times the solubility product. This supersaturated state favors precipitation, although the comparison alone cannot determine how quickly crystals form.",
        "F039 Chemistry 2e 15.1 predicting precipitation",
    ),
    (
        "Which functional group does the middle carbon in CH₃COCH₃ belong to?",
        "Ketone", ["Aldehyde", "Ester", "Carboxylic acid"],
        "The carbonyl carbon bonds directly to a carbon on each side. That arrangement defines a ketone. An aldehyde would have a hydrogen directly attached to the carbonyl carbon.",
        "F043 Chemistry 2e 20.3 aldehydes and ketones",
    ),
    (
        "Which route do protons follow through ATP synthase during mitochondrial ATP production?",
        "Intermembrane space to matrix", ["Matrix to intermembrane space", "Cytosol to intermembrane space", "Intermembrane space to cytosol"],
        "Protons flow back across the inner mitochondrial membrane into the matrix through ATP synthase. Movement toward the intermembrane space establishes the gradient that powers this return.",
        "F047 Biology 2e 7.4 chemiosmosis",
    ),
    # Form 4
    (
        "A 40 mL sample of 0.60 M solution is diluted to 150 mL. What concentration results?",
        "0.16 mol/L", ["0.13 mol/L", "0.22 mol/L", "2.25 mol/L"],
        "Dilution leaves the solute amount unchanged. Multiply 0.60 by 40/150 to get 0.16 mol/L. Using 190 mL would treat the stated final volume as added solvent.",
        "F040 Chemistry 2e 3.3 dilution",
    ),
    (
        "Two equal bond dipoles cancel in a linear triatomic molecule. What happens if the molecule bends while dipole magnitudes stay fixed?",
        "A dipole along the angle bisector", ["A dipole normal to the molecular plane", "Zero resultant from the matching bonds", "Twice the magnitude of one bond dipole"],
        "The molecular dipole is the vector sum of the bond dipoles. Bending keeps the perpendicular components balanced but leaves a component along the angle bisector.",
        "F044 Chemistry 2e 7.6 molecular polarity and dipole moment",
    ),
    ("What reduced electron carriers result from one turn of the citric acid cycle per acetyl group?",
     "3 NADH and 1 FADH₂",
     ["2 NADH and 1 FADH₂", "3 NADH and 2 FADH₂", "2 NADH and 2 FADH₂"],
     "Three reductions of NAD⁺ and one reduction of FAD occur per turn. The ATP or GTP formed separately does not count as a reduced electron carrier.",
     "F048 Biology 2e 7.3 products of the citric acid cycle"),
]

CHECKS = [
    (round(10**(5.40-4.80),2), 3.98),  # F037
    (round(.03*.2/2/.025,3), .12),  # F038
    (round(6e-8/2e-8), 3),  # F039
    (.6*40/150, .16),  # F040
    (-1-2+8, 5),  # F041
]
