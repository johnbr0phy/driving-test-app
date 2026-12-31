"""Original FE Environmental practice problems. Source tags refer to facts.py."""

from math import log10

Q = [
    # Form 1
    (
        'Residents drink from a well contaminated by soil leaching. Which medium supplies the well and what exposure route follows?',
        'Groundwater and ingestion',
        ['Groundwater and inhalation', 'Soil and dermal absorption', 'Soil and ingestion'],
        'Groundwater carries the dissolved material to the well. Drinking brings it into the body by ingestion. Soil supplies the pollutant but is upstream of the groundwater pathway.',
        'F088 [risk] Step 3, different kinds of doses',
    ),
    (
        'A chronic oral exposure estimate is 0.012 mg/kg-day against a matching reference dose of 0.020 mg/kg-day. What does the hazard quotient indicate?',
        '0.60, below the reference level',
        ['1.67, above the reference level', '0.40, below the reference level', '1.60, above the reference level'],
        'Divide the chronic dose by its matching reference dose to get 0.012/0.020 = 0.60. This comparison is below one. The reciprocal 1.67 reverses the two doses. A quotient is a screening ratio and does not give a probability of harm.',
        'F094 [rags] Chapter 8, hazard quotient glossary',
    ),
    # Form 2
    (
        'An unshielded point source produces 84 dB at 10 m. What lossless free-field level reaches 40 m?',
        '72 dB',
        ['78 dB', '66 dB', '60 dB'],
        'Four times the distance spreads the power over 16 times the area. The change is 10 log₁₀(1/16) = -12.0 dB, leaving about 72 dB. A 6 dB decrease corresponds to only one distance doubling.',
        'F090 [wave] Sound intensity and sound intensity level, 17.12',
    ),
    (
        'Chronic hazard quotients are 0.45 and 0.35 for liver effects, 0.30 for hearing. What is the liver index?',
        '0.80',
        ['0.45', '0.40', '1.10'],
        'Group matching effects over the same exposure duration and add their quotients. The liver index is 0.45 + 0.35 = 0.80. Summing all three gives 1.10 and mixes different endpoints.',
        'F095 [rags] Chapter 8, glossary and 8.2.2',
    ),
    # Form 3
    (
        'A chute releases dust beside workers. Which redesign provides local exhaust control?',
        'Fit a ducted capture hood at the discharge',
        ['Place a supply diffuser above the discharge', 'Add roof extraction over the work aisle', 'Increase airflow through wall louvers'],
        'A capture hood intercepts material as it leaves the chute. A larger roof fan could dilute the room average while leaving people close to the discharge exposed before mixing.',
        'F092 [ccosh] Types of ventilation',
    ),
    (
        'A screening model uses lifetime average intake 0.00004 mg/kg-day and oral slope factor 0.25 per mg/kg-day. What excess lifetime cancer risk follows?',
        '1 in 100,000',
        ['1 in 25,000', '1 in 400,000', '1 in 6,250'],
        'For a low-risk linear estimate, multiply the lifetime average daily intake by the slope factor. The product 0.00004 × 0.25 = 0.00001 corresponds to one in 100,000. Dividing by the slope would give one in 6,250.',
        'F096 [rags] 8.2.1, risk characterization',
    ),
    # Form 4
    (
        'For a resident ingesting a contaminant, which tracked quantity represents internal dose?',
        'Mass crossing the gut wall',
        ['Mass reaching the target organ', 'Mass entering the mouth', 'Mass remaining in the gut'],
        'Internal dose counts what crosses the absorption barrier. The swallowed amount includes material that can pass through unabsorbed. The amount reaching a particular organ depends on subsequent distribution.',
        'F089 [risk] Step 3, potential and absorbed doses',
    ),
    (
        'With oral point of departure 6 mg/kg-day and multiplicative uncertainty factors 10 and 3, what reference dose follows?',
        '0.20 mg/kg-day',
        ['0.46 mg/kg-day', '0.60 mg/kg-day', '2.00 mg/kg-day'],
        'The combined uncertainty factor is 10 × 3 = 30. Dividing the point of departure by 30 gives 6/30 = 0.20 mg/kg-day. Adding the factors would yield about 0.46 mg/kg-day.',
        'F093 [risk] Step 2, non-linear dose-response assessment',
    ),
]

CHECKS = [
    (.012/.020, .6),  # F094
    (round(84+10*log10((10/40)**2)), 72),  # F090
    (.45+.35, .80),  # F095
    (round(1/(.00004*.25)), 100000),  # F096
    (6/(10*3), .2),  # F093
]
