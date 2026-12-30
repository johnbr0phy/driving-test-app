"""Original PE Mechanical TFS practice. Supportive Knowledge."""

from math import sqrt

Q = [
    # Form 1
    ("An optional $18,000 burner upgrade saves $10,000 at each of two year-ends. At 8%, which decision maximizes incremental present value?",
     "Decline because net present value is about −$167",
     ["Proceed because net present value is about $2000", "Proceed because net present value is about $519", "Decline because net present value is about −$853"],
     "Discount the two savings separately. The net value is 10000/1.08 + 10000/1.08² − 18000 = −$167 rounded. Retaining the burner has zero incremental value and is preferable.",
     "F176 CMU Economics 6.6, Eqs 6.2-7"),
    (
        'Draining takes two days. Inspection and lifting follow in parallel for four and six days respectively. Testing then takes three days. How long is the critical path?',
        '11 days',
        ['15 days', '9 days', '8 days'],
        'After draining, inspection and lifting may run together. The longer lifting path controls the test start, giving 2 + 6 + 3 = 11 days.',
        'F180 CMU Scheduling 10.2-3',
    ),
    ("A balanced three-phase motor draws 48 A at 460 V line-to-line and 0.86 power factor. What real power enters?",
     "32.9 kW",
     ["38.2 kW", "19.0 kW", "22.1 kW"],
     "For three-phase line values, the input is √3 × 460 × 48 × 0.86 W, or 32.9 kW. Omitting power factor would give apparent power in kVA.",
     "F183 DOE Motor, Eq 1"),
    ("A thin cylinder has 500 mm radius and 5 mm wall. Does 150 psi differential meet a 100 MPa project hoop limit?",
     "No, hoop stress is about 103 MPa",
     ["Yes, hoop stress is about 82 MPa", "Yes, hoop stress is about 97 MPa", "No, hoop stress is about 150 MPa"],
     "Convert 150 psi to 1.034 MPa using 0.006894757 MPa/psi. The hoop stress pr/t is then 1.034 × 500/5, about 103 MPa. Using the longitudinal stress would understate this check.",
     "F192 NIST 811 B.9 Pressure, Roylance Pressure Vessels Eq 3"),
    # Form 2
    ("A task has EF=8, LF=13 and sole successor ES=10 days from project start. With zero lag and finish-to-start logic, what free and total float apply?",
     "2 days free and 5 days total",
     ["2 days free and 3 days total", "1 day free and 5 days total", "1 day free and 3 days total"],
     "Delaying completion until day 10 leaves the successor's early start unchanged. Delay up to day 13 preserves project completion, giving 2 days free and 5 days total float.",
     "F181 CMU Scheduling 10.4, Eqs 10.9-11"),
    (
        'At rated voltage a motor runs at 1764 rpm, synchronous at 1800 and full-load at 1740. What load fraction does linear slip indicate?',
        '60%',
        ['40%', '2%', '98%'],
        'Measured slip is 36 rpm and full-load slip is 60 rpm. Their ratio gives an estimated 60% of rated load. Slip as a percentage of synchronous speed is a different quantity.',
        'F187 DOE Motor, Eq 5, slip method',
    ),
    ("A thin sphere of radius 900 mm holds 1.6 MPa differential pressure. At 90 MPa allowable stress, what minimum membrane thickness is required before allowances?",
     "8.0 mm",
     ["16.0 mm", "7.2 mm", "14.4 mm"],
     "The two tangential stresses in a sphere are equal. Solving pr/(2t) = 90 MPa for thickness gives 1.6 × 900/(2 × 90) = 8.0 mm. A cylindrical hoop equation would double it.",
     "F188 Roylance Pressure Vessels Eq 1"),
    (
        'A purchaser requires U≥850 W/(m²·K). A supplier quotes 148 Btu IT/(h·ft²·°F) on the same area basis. Which procurement finding applies?',
        'Reject, the rating is about 10 W/(m²·K) short',
        ['Accept, the rating exceeds the minimum by about 10 W/(m²·K)', 'Reject, the rating is about 702 W/(m²·K) short', 'Accept, the rating exceeds the minimum by about 664 W/(m²·K)'],
        "The NIST conversion factor for this coefficient is 5.67826. Multiplying 148 by that factor gives about 840 W/(m²·K), below the purchaser's minimum by about 10 W/(m²·K).",
        'F193 NIST 811 B.9, Heat Transfer Coefficient',
    ),
    # Form 3
    (
        'A pump costs $60,000 with $12,000 salvage after five years. At 8%, what uniform year-end cost recovers the investment?',
        '$12982',
        ['$12022', '$15027', '$9600'],
        'First subtract the discounted salvage value, 12000/1.08⁵, from the purchase cost. Multiply the net present cost by the capital recovery factor 0.08/(1 − 1.08⁻⁵) to get $12982 per year.',
        'F177 CMU Economics 6.6, Eq 6.9',
    ),
    (
        'One crane serves a two-day pump lift and three-day fan lift. Independent crews then need six and two days respectively after each lift. Which sequence minimizes duration?',
        'Pump first, completing both jobs in eight days',
        ['Fan first, completing both jobs in eleven days', 'Pump first, completing both jobs in seven days', 'Fan first, completing both jobs in eight days'],
        'Starting the pump lets alignment run from day 2 to day 8 while fan work finishes on day 7. Lifting the fan first delays pump completion until day 11. Starting the longer follow-up task sooner shortens the outage.',
        'F182 CMU Scheduling 10.2, resources and 10.9',
    ),
    (
        'A 75 kW shaft load runs 4000 hours annually. Motor efficiency rises from 88% to 94%. What electricity saving results?',
        '21.8 MWh',
        ['18.0 MWh', '20.5 MWh', '19.1 MWh'],
        'The annual shaft delivery stays at 300 MWh. Divide that delivery by each efficiency to get electrical input, then subtract the new input from the old for 21.8 MWh saved.',
        'F186 DOE Motor, Eqs 2, 7, DOE Fans p 57',
    ),
    (
        'A project standard requires 15% reserve over 380 US gpm. Does 27.0 L/s at the required head qualify?',
        'No, it falls short by about 0.57 L/s',
        ['Yes, it exceeds the requirement by about 3.03 L/s', 'No, it falls short by about 1.21 L/s', 'Yes, it exceeds the requirement by about 0.57 L/s'],
        'The required flow is 380 × 1.15 = 437 US gpm. At 0.0630902 L/s per US gpm, that is 27.57 L/s. The pump misses the stated criterion by about 0.57 L/s.',
        'F194 NIST 811 B.9, Volume Flow Rate and HI 1.B',
    ),
    # Form 4
    (
        'A $40,000 outlay returns $48,400 only at year two. What annual internal rate of return results?',
        '10.0%',
        ['21.0%', '10.5%', '17.4%'],
        'At the internal rate of return, discounted receipts equal the investment. Solve (1 + i)² = 48400/40000 to find i = 10.0% per year.',
        'F178 CMU Economics 6.5-6, internal rate of return',
    ),
    (
        'Feeder power factor rises from 0.72 to 0.90 at fixed real power and voltage. How does supply current change?',
        'Falls by 20%',
        ['Rises by 25%', 'Falls by 18%', 'Rises by 18%'],
        'With constant real power and voltage the current varies inversely with power factor. The new supply current is 0.72/0.90 = 0.80 of its initial value, a 20% reduction.',
        'F185 DOE Motor, Eq 1 and Electrical Glossary',
    ),
    (
        'Hoop and axial tension are 120 and 60 MPa respectively. With E=200 GPa and ν=0.30, what elastic hoop microstrain results under plane stress?',
        '510 µε',
        ['600 µε', '690 µε', '120 µε'],
        'Axial tension produces transverse contraction. Subtract the Poisson term before dividing by modulus, giving (120 − 0.30 × 60)/200000 = 0.000510, or 510 µε.',
        'F190 Roylance Pressure Vessels Eqs 6-7',
    ),
    ("A thin cylinder has radius-to-wall ratio 40. What differential pressure corresponds to the project's 14,000 psi hoop limit?",
     "2.413 MPa",
     ["2.362 MPa", "1.207 MPa", "0.350 MPa"],
     "For a thin cylinder the hoop stress is 40 times the pressure difference. Divide the allowable stress by 40 to get 350 psi. Multiplying by 0.006894757 MPa/psi gives 2.413 MPa rounded.",
     "F192 NIST 811 B.9 Pressure, Roylance Pressure Vessels Eq 3"),
]

# Calculations use full precision until the answer is rounded.
CHECKS = [
    (round(10000/1.08+10000/1.08**2-18000), -167),  # SUP-001
    (round(2+max(4,6)+3, 0), 11),  # SUP-002
    (round(sqrt(3)*460*48*.86/1000, 1), 32.9),  # SUP-003
    (round(150*.006894757*500/5), 103),  # SUP-004
    (10-8, 2),  # SUP-005
    (13-8, 5),  # SUP-005
    (round(100*(1800-1764)/(1800-1740), 0), 60),  # SUP-006
    (round(1.6*900/(2*90), 1), 8.0),  # SUP-007
    (round(850-148*5.67826), 10),  # SUP-008
    (round((60000-12000/1.08**5)*.08/(1-1.08**(-5)), 0), 12982),  # SUP-009
    (max(2+6,2+3+2), 8),  # SUP-010
    (max(3+2,3+2+6), 11),  # SUP-010
    (round(75*4000*(1/.88-1/.94)/1000, 1), 21.8),  # SUP-011
    (round(380*1.15*.0630902-27,2), 0.57),  # SUP-012
    (round(100*(sqrt(48400/40000)-1), 1), 10.0),  # SUP-013
    (round(100*(1-.72/.9)), 20),  # SUP-014
    (round((120-.3*60)/200000*1e6, 0), 510),  # SUP-015
    (round(14000*.006894757/40, 3), 2.413),  # SUP-016
]
