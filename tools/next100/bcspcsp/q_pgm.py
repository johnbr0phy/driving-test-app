"""BCSP CSP practice. Program Management."""

CHECKS = [
    (round(1-(1-.90)*(1-.80),2), .98),  # PGM-007
    (2+max(4,7)+3, 12),  # PGM-008
    (72/90, .8),  # PGM-009
    ((4+2)*200000/300000, 4),  # PGM-011
    ((10*6+30*10)/40, 9),  # PGM-013
    (3*12-28, 8),  # PGM-015
    (round(3*.90**2*.10+.90**3,3), .972),  # PGM-021
    (120-120, 0),  # PGM-023
    (8*200000/320000, 5),  # PGM-024
    ((7+10)/2, 8.5),  # PGM-025
    ((4+48//24)%7, 6),  # PGM-031
    (max(3,6,9), 9),  # PGM-032
    (round(.96*.95,3), .912),  # PGM-033
    (54/72, .75),  # PGM-035
    (round(121/(1.10**2)-100,2), 0),  # PGM-036
    (210000-15000-5000, 190000),  # PGM-037
    (100*(60+30)/(30+60+10), 90),  # PGM-038
    (round(40+2.03*12/36**.5,2), 44.06),  # PGM-039
    (round(.9*(1-(1-.8)**2),3), .864),  # PGM-047
    (65+48, 113),  # PGM-049
    ((64/(5-1))**.5, 4),  # PGM-052
]

Q = [
    # Practice form 1
    (
        'A customer hires a consultant to assess a supplier against contract terms. How is this audit classified?',
        'Second-party supplier audit', ['Third-party supplier audit', 'First-party internal audit', 'Third-party certification audit'],
        "An audit commissioned by a supplier's customer is second-party. The consultant acts for that customer even while working outside both firms.",
        'F201 ASQ What Is an Audit, First-Party, Second-Party and Third-Party Audits',
    ),
    ("In EPA's published step-by-step guide to building an EMS, which phase includes holding an emergency drill?",
     "Check",
     ["Do", "Act", "Plan"],
     "EPA places the drill in Check at step 21. The drill tests how well the response arrangements work. Step 16 in Do covers putting operational controls into practice.",
     "F208 EPA EMS Do step 16, Check step 21, Act step 25"),
    (
        'An OSHA PSM team replaces an old hazard analysis. How long must the site keep the previous analysis?',
        'For the full life of the process', ['Through the next revalidation', 'For five years after each revision', 'Through two compliance audits'],
        'The process history includes analyses, updates and documented resolutions for the life of the process. The five-year interval sets the deadline for revalidation.',
        'F212 29 CFR 1910.119(e)(7)',
    ),
    (
        'Investigators build a timeline from interviews and logs before tracing contributing conditions. Which investigation method are they using?',
        'Events and causal factor analysis', ['Barrier performance analysis', 'Failure mode and effects analysis', 'Comparative change analysis'],
        'Events and causal factor analysis organizes evidence into a sequence before tracing contributors. Change analysis concentrates on differences between conditions.',
        'F219 ASQ Root Cause Analysis, Approaches',
    ),
    ("A manufacturer offers a different model of pump for an OSHA PSM process. What would make the swap a replacement in kind?",
     "Meeting the existing technical specification",
     ["Using the current approved vendor", "Matching the original purchase cost", "Keeping the same overhaul interval"],
     "OSHA defines replacement in kind by satisfaction of the design specification. Vendor approval or matching expected life alone does not establish that match.",
     "F226 29 CFR 1910.119(b),(l)(1)"),
    (
        'Corrosion jams an inlet valve open, causing overflow. Which entry belongs in the FMEA failure mode column?',
        'Inability to close', ['Corroded valve trim', 'Vessel overflow', 'Loss of inventory'],
        'The failure mode describes how the valve fails its function. Corrosion is the cause and overflow is the resulting effect.',
        'F233 ASQ FMEA Procedure, Failure potential through Root causes',
    ),
    (
        'Either of two independent fans provides enough flow. Their mission reliabilities are 0.90 and 0.80. What is system reliability?',
        '0.98', ['0.72', '0.85', '0.92'],
        'Both fans must fail to lose ventilation. Multiply the failure probabilities, 0.10 and 0.20, then subtract 0.02 from one. Multiplying reliabilities would require both to operate.',
        'F237 NIST e-Handbook 8.1.8.3',
    ),
    (
        'A two-day shutdown precedes parallel repairs lasting four and seven days. A three-day check follows both. What is the earliest finish?',
        'End of day 12', ['End of day 16', 'End of day 9', 'End of day 10'],
        'The longer repair controls the start of the final check. Add two days, seven days and three days. Adding both repair durations would treat parallel work as sequential.',
        'F242 GAO-16-89G Best Practices 2 and 6',
    ),
    (
        'A guard retrofit has earned value of 72 cost units and actual cost of 90. What is its cost performance index?',
        '0.80', ['1.25', '0.20', '1.80'],
        'Divide earned value by actual cost. The result, 0.80, means each cost unit spent earned less than one budgeted unit of work.',
        'F246 GAO-20-195G ch 19 table 23',
    ),
    (
        'A safety director wants to isolate how equipment life affects a cost estimate. Which method fits?',
        'One-way sensitivity analysis', ['Multi-input scenario analysis', 'Earned value trend analysis', 'Critical path analysis'],
        'Change service life while holding other assumptions fixed. A scenario that changes several cost inputs together obscures the effect of service life alone.',
        'F250 GAO-20-195G ch 11 and Glossary, Sensitivity analysis',
    ),
    (
        'A plant logs four days-away, two restriction-only and three other recordable cases in 300,000 hours. What is its BLS DART rate?',
        '4.0', ['6.0', '3.0', '2.7'],
        'Include the six days-away or restricted-duty cases. Multiplying six by 200,000 and dividing by 300,000 gives 4.0. Including all nine would give the total recordable rate.',
        "F256 BLS How to Compute Your Firm's Incidence Rate, columns H and I",
    ),
    ("A trainer wants to assess the practical skill of issuing work permits immediately after a course. Which result should the trainer compare with baseline?",
     "Correct approvals in simulated cases",
     ["Scores on a test of legal definitions", "Confidence ratings for actual cases", "Accuracy of recall of course topics"],
     "A scored simulation tests application of a skill. A written test may capture related knowledge, while reported confidence measures perception.",
     "F260 CCOHS Leading and Lagging Indicators, impact"),
    (
        'Ten inspectors average six minutes each. Thirty others average ten minutes each. What is the pooled mean?',
        '9 minutes', ['8 minutes', '7 minutes', '10 minutes'],
        'Weight each mean by its group size. The combined total is 360 minutes across 40 people. Averaging the two means directly would give equal weight to unequal groups.',
        'F263 NIST e-Handbook 1.3.5.1 Mean',
    ),
    # Practice form 2
    (
        'An auditor watches welding and compares amperage and travel speed with the approved procedure. Which audit focuses on these checks?',
        'Process audit', ['Product audit', 'System audit', 'Financial audit'],
        'The auditor checks how the work is performed against operating parameters. A product audit would examine the completed weld against its specification.',
        'F203 ASQ What Is an Audit, Three Different Types',
    ),
    (
        'An OSHA PSM compliance audit finished 28 months ago. At most how many months remain before the next required evaluation?',
        '8 months', ['2 months', '20 months', '32 months'],
        'The compliance evaluation is required at least every three years. Subtract 28 elapsed months from 36. The five-year hazard analysis interval applies to a different review.',
        'F211 29 CFR 1910.119(o)(1)-(2)',
    ),
    ("Who does EPA identify to drive implementation of an environmental management system and promote it to executives?",
     "EMS champion",
     ["Lead internal auditor", "Management review chair", "Employee training coordinator"],
     "The champion leads the implementation effort and makes the case for it to management. An internal auditor evaluates the system's performance.",
     "F206 EPA EMS Plan step 4"),
    (
        'A team reconstructs which controls could have prevented or detected an overflow and why they failed. Which method fits?',
        'Barrier analysis', ['Change analysis', 'Trend analysis', 'Pareto analysis'],
        'Barrier analysis examines protective functions and how they failed. Change analysis instead asks what differed when performance deteriorated.',
        'F217 ASQ Root Cause Analysis, Approaches',
    ),
    ("Contractor work was involved in an OSHA PSM incident. The host's investigation team includes a process expert. Which additional representation does OSHA require?",
     "An employee of that contractor",
     ["An independent contractor's safety lead", "The contractor's external insurer", "The host's legal adviser"],
     "When contractor work is involved the team includes a contract employee. The team also needs a person knowledgeable about the process and other appropriate expertise.",
     "F222 29 CFR 1910.119(m)(3)"),
    (
        'A control logic change affects contract mechanics at an OSHA PSM facility. When must their change training be complete?',
        'Before the modified unit restarts', ['Before the next planned plant turnaround', 'By the next compliance audit', 'Within a month of startup'],
        'Affected contract personnel, operators and maintenance staff need information and training before startup of the changed process. A training date after startup is too late.',
        'F228 29 CFR 1910.119(l)(3)',
    ),
    (
        'An analyst starts with loss of cooling and works backward to combinations of contributing failures. Which method fits?',
        'Fault tree analysis', ['Failure mode analysis', 'Job safety analysis', 'Pareto charting'],
        'A fault tree starts with a defined unwanted event and traces potential causes. Failure mode analysis starts from component or functional failures and follows their effects.',
        'F231 CCOHS Incident Investigation, Root cause analysis tools',
    ),
    (
        'Three independent detectors each work with probability 0.90. A trip requires at least two. What is the trip probability on demand?',
        '0.972', ['0.729', '0.810', '0.999'],
        'Exactly two respond with probability 3 times 0.90 squared times 0.10. Add 0.90 cubed for all three. The result includes every successful pair without double counting.',
        'F238 NIST e-Handbook 8.1.8.4',
    ),
    (
        'A task can slip two days without delaying its successor and five without delaying project finish. What is its free float?',
        'Two days', ['Three days', 'Five days', 'Seven days'],
        "Free float protects a successor's early start. Total float protects project completion, which accounts for the five-day allowance.",
        'F243 GAO-16-89G Best Practices 3 note 19 and 6',
    ),
    (
        'A project budgeted at 120 units finishes late at 135 units. With all work earned, what is final schedule variance?',
        '0 budget units', ['+15 budget units', '-15 budget units', '-120 budget units'],
        'At completion, earned value equals the planned 120 units. Their difference is zero even though the project missed its deadline. The additional 15 units affect cost variance.',
        'F248 GAO-20-195G ch 19 p 256',
    ),
    (
        'A site records six nonfatal cases requiring days away and two other nonfatal recordables in 320,000 hours. What is its total BLS recordable rate?',
        '5.00', ['3.75', '2.50', '8.00'],
        'All eight cases enter this rate. Multiply by 200,000 and divide by 320,000 hours worked. Counting just the six days-away cases gives 3.75.',
        "F255 BLS How to Compute Your Firm's Incidence Rate, calculation",
    ),
    (
        'A survey records delays of 18, 4, 7, 40, 10 and 5 minutes. What is the median?',
        '8.5 minutes', ['7.0 minutes', '10.0 minutes', '14.0 minutes'],
        'Order the six values from shortest to longest. The middle values are seven and ten, whose average is 8.5. The 40-minute delay has a larger effect on the mean.',
        'F264 NIST e-Handbook 1.3.5.1 Median and extreme values',
    ),
    (
        'A team reports a 95% confidence interval for mean repair time. What does 95% describe in repeated sampling?',
        'Intervals covering the true mean', ['Repairs within the mean interval', 'Repairs below the interval midpoint', 'Samples matching the previous mean'],
        'Under the model, about 95 percent of intervals built the same way capture the population mean. Individual repair times can vary far beyond those limits.',
        'F265 NIST e-Handbook 1.3.5.2 confidence coefficient',
    ),
    # Practice form 3
    (
        "Who reviews funding adequacy, corrective actions and strategic fit during the Act phase of EPA's EMS cycle?",
        'Top management', ['Internal audit team', 'Process operators', 'External assessors'],
        'Senior leaders conduct the management review and assess whether the system still fits organizational needs. Internal auditors supply findings for that review.',
        'F209 EPA EMS Act step 26',
    ),
    (
        'A refinery has completed six OSHA PSM compliance audits. What is the minimum number of most recent reports to retain?',
        'Two reports', ['One report', 'Three reports', 'Six reports'],
        'OSHA requires retention of the two most recent compliance audit reports. The process lifetime rule for hazard analyses does not apply to this audit record.',
        'F210 29 CFR 1910.119(o)(5)',
    ),
    (
        'An OSHA PSM inspection entry names the inspector, date, method and findings. What field is missing?',
        'Identity of the inspected unit', ['Inspector license number', 'Next scheduled inspection', 'Projected cost of essential repairs'],
        'The record must link the inspection or test to the actual equipment. A future inspection date cannot supply that link.',
        'F214 29 CFR 1910.119(j)(4)(iv)',
    ),
    (
        'A workshop sorts possible incident causes under equipment, people and methods, allowing causes on multiple branches. Which tool fits?',
        'Fishbone diagram', ['Fault tree diagram', 'Pareto chart', 'Process control chart'],
        'A fishbone diagram organizes possible causes by category and permits overlap. A Pareto chart ranks measured totals instead of structuring a brainstorm.',
        'F220 ASQ Fishbone Diagram procedure',
    ),
    (
        'A qualifying OSHA PSM incident occurs at 3 p.m. Friday. What is the outside deadline to start investigating?',
        'Sunday at 3 p.m.', ['Saturday at 3 p.m.', 'Monday at 3 p.m.', 'Tuesday at 3 p.m.'],
        'Begin as promptly as possible and no later than 48 hours after the incident. The clock runs through the weekend.',
        'F224 29 CFR 1910.119(m)(1)-(2)',
    ),
    (
        'One failure mode has three effects rated 3, 6 and 9 for severity. How does ASQ assign severity in FMEA?',
        'Use the highest rating', ['Use the mean rating', 'Use the lowest rating', 'Use the sum of ratings'],
        'Record the most severe effect for that mode. Averaging would reduce the rating to six and obscure the worst outcome.',
        'F234 ASQ FMEA Procedure, Rate severity',
    ),
    (
        'Two independent interlocks must both work. Their mission reliabilities are 0.96 and 0.95. What is system reliability?',
        '0.912', ['0.998', '0.955', '0.950'],
        'Both components must succeed, so multiply their reliabilities. A value of 0.998 would apply if either one could perform the full function.',
        'F236 NIST e-Handbook 8.1.8.2',
    ),
    (
        'A fresh standby unit takes over perfectly on failure and does not age while idle. How do operating lifetimes combine?',
        "Add the units' operating lifetimes", ['Use the longer operating life', 'Use the shorter operating life', "Average the units' operating lifetimes"],
        'The second unit starts its service life after the first fails. Taking the longer lifetime would describe two units that age together and can each carry the load.',
        'F239 NIST e-Handbook 8.1.8.5',
    ),
    (
        'A ventilation upgrade has earned 54 work units against 72 planned. What is its schedule performance index?',
        '0.75', ['1.33', '0.25', '1.25'],
        'Divide earned by planned value to get 0.75. A value below one means less work has been completed than planned by the review date.',
        'F247 GAO-20-195G ch 19 table 23',
    ),
    (
        'A control costs 100 units now and saves 121 units in two years. At 10% annual discount, what is its net present value?',
        '0 units', ['10 units', '21 units', '1 unit'],
        'Discount the single saving for two periods. Dividing 121 by 1.10 squared gives 100, which just offsets the outlay. Ignoring discounting would give 21.',
        'F249 GAO-20-195G Glossary, Net present value',
    ),
    (
        'Payroll shows 210,000 paid hours including 15,000 vacation hours and 5,000 holiday hours, both unworked. Which denominator fits BLS injury rates?',
        '190,000 hours', ['195,000 hours', '205,000 hours', '210,000 hours'],
        'Subtract both categories of paid absence to obtain hours worked. Removing vacation alone would still count the unworked holiday hours.',
        "F257 BLS How to Compute Your Firm's Incidence Rate, hours worked",
    ),
    (
        'Trips caused 30 lost hours, burns 60 and cuts 10. What cumulative share follows the second Pareto bar by time lost?',
        '90%', ['70%', '60%', '40%'],
        'A time-based Pareto chart orders burns first and trips second. Their 90 hours make up 90 percent of the total. Counting only the burns would omit the second bar.',
        'F262 ASQ Pareto Chart Procedure steps 1-9',
    ),
    (
        'For 36 readings, the mean is 40 and the sample standard deviation is 12. With critical t of 2.03, what is the upper confidence limit for the mean?',
        '44.06', ['40.68', '64.36', '42.03'],
        'Divide 12 by the square root of 36 to get a standard error of two. Multiply by 2.03 and add to 40. Using the standard deviation directly would make the interval too wide.',
        'F266 NIST e-Handbook 1.3.5.2 Definition',
    ),
    # Practice form 4
    (
        'Employees independent of operations audit their own company against an adopted external standard. How is the audit classified?',
        'First-party audit', ['Second-party audit', 'Third-party audit', 'Supplier qualification audit'],
        'The organization audits itself through its own impartial staff. Using external criteria does not turn that work into an independent certification audit.',
        'F216 ASQ What Is an Audit, First-Party, Second-Party and Third-Party Audits',
    ),
    ("A supervisor is accountable for repairs but must ask a different department to release mechanics. What would enable direct deployment of that crew?",
     "Delegated authority",
     ["A wider statement of responsibility", "Additional technical instruction", "A revised production target"],
     "Responsibility assigns the duty, while authority permits the supervisor to direct the work. Knowledge of procedures addresses competence.",
     "F205 CCOHS General Elements, Individual OH&S responsibilities"),
    (
        "A plant promises neighbors quarterly noise reports. In EPA's EMS model, where should it check fulfillment of that agreement?",
        'Compliance evaluation', ['Aspect identification', 'Operational budgeting', 'Emergency response testing'],
        'EPA includes voluntary agreements in the set of obligations assessed for compliance. Identifying a noise source as an aspect is a separate activity.',
        'F207 EPA EMS Check step 20',
    ),
    (
        'Defects rise after a shift transfer. Investigators compare staffing, instructions and equipment before and after. Which technique fits?',
        'Change analysis', ['Barrier analysis', 'Failure mode analysis', 'Cause ranking by cost'],
        'Change analysis seeks differences linked to the shift in performance. Barrier analysis targets preventive and detection measures that failed.',
        'F218 ASQ Root Cause Analysis, Approaches',
    ),
    (
        'Under OSHA PSM, what minimum retention applies to a completed incident investigation report?',
        'Five years', ['Three years', 'Two years', 'Seven years'],
        'The investigation report carries a five-year retention period. The three-year interval concerns compliance audits.',
        'F225 29 CFR 1910.119(m)(7)',
    ),
    ("Which timing detail must an OSHA PSM team consider before approving a temporary alteration?",
     "How long the change is needed",
     ["When the last compliance audit ended", "How long previous incident records were kept", "When the next annual audit report is due"],
     "Before a change, consider the time period it needs alongside its technical basis and safety impact. An audit interval does not define when a temporary change should end.",
     "F227 29 CFR 1910.119(l)(2)"),
    (
        'Two backup channels share a power supply. Which assumption is threatened when calculating system reliability?',
        'Independent failure events', ['Identical power ratings', 'Equal inspection intervals', 'Constant individual failure rates'],
        'One supply fault can disable both channels at once. Multiplying channel failure probabilities requires independence, even if individual failure rates are constant.',
        'F241 NIST e-Handbook 8.1.8.3 assumptions',
    ),
    (
        'A controller (0.90) and at least one of two alarms (0.80 each) must work. Assuming independence, what is system reliability?',
        '0.864', ['0.576', '0.960', '0.996'],
        'The alarm pair succeeds with probability one minus 0.20 squared, or 0.96. Multiply by 0.90 for the required controller. Using 0.96 alone ignores the controller.',
        'F240 NIST e-Handbook 8.1.8.6 with 8.1.8.2-3',
    ),
    ("Two inspections need the same technician. A planner reschedules one beyond its available float to respect that staffing limit. Which technique is this?",
     "Resource leveling",
     ["Duration compression", "Scope decomposition", "Start-to-start sequencing"],
     "Resource leveling adjusts work to the available capacity. If there is too little float, this may delay the project. Compression aims to shorten durations.",
     "F244 GAO-16-89G Best Practice 3 pp 57-58"),
    (
        'A retrofit has spent 65 cost units against a budget of 95. The remaining forecast is 48. What is the estimate at completion?',
        '113 units', ['95 units', '78 units', '143 units'],
        'Add the actual cost to date to the estimate for remaining work. Using the original budget in place of costs already incurred would give 143 units.',
        'F252 GAO-20-195G Earned Value Management, EAC performance data',
    ),
    ("Which percentile corresponds to the third quartile of injury rates for a given industry and establishment size?",
     "75th percentile",
     ["25th percentile", "50th percentile", "90th percentile"],
     "The third quartile is the 75th percentile. It marks the boundary between the third and fourth quarters of an ordered distribution.",
     "F258 BLS How to Compute Your Firm's Incidence Rate, comparisons and quartiles"),
    (
        'Which pair consists entirely of leading safety indicators?',
        'Audit frequency and training participation', ['Spill count and training participation', 'Audit frequency and injury severity', 'Spill count and injury severity'],
        'Audits and training participation track preventive activity. Spill counts and injury severity describe events that already occurred.',
        'F259 CCOHS Leading and Lagging Indicators, examples',
    ),
    (
        'Five repair times in minutes have summed squared deviations of 64 from their mean. What is the sample standard deviation in minutes?',
        '4 minutes', ['8 minutes', '3.58 minutes', '16 minutes'],
        'Sample variance divides 64 by four degrees of freedom, giving 16 squared minutes. Taking the square root gives four minutes. Dividing by five would use the population formula.',
        'F267 NIST e-Handbook 1.3.5.6 Definitions of variability',
    ),
]
