Q = [
    ('A Queensland roadworks assessment reports eight-hour equivalent continuous noise exposure of 88 dB(A). Which WHS '
     'standard applies?',
     '85 dB(A)',
     ['80 dB(A)', '90 dB(A)', '95 dB(A)'],
     'The eight-hour equivalent exposure standard is 85 dB(A). The reported 88 dB(A) exceeds that benchmark for continuous '
     'noise.',
     'F979 WHSR s56(1)(a), (2) and Construction traffic code 8.6 p. 19'),
    ('A Queensland controller records a reversing incident. Which entry describes the hazard under the risk code?',
     'Restricted rear visibility',
     ['Chance of striking a worker', 'Worker struck by a truck', 'Bruising from the impact'],
     'A blind area behind a reversing truck is a condition capable of causing harm. A possible collision describes what '
     'could happen, while bruising describes actual harm.',
     'F110 RiskCoP Appendix A, hazard'),
    ('A Queensland crew reviews compressor noise. Which possibility describes risk as the WHS code defines it?',
     'A worker could suffer hearing loss',
     ['A worker could encounter loud noise',
      'The compressor could exceed noise limits',
      'The compressor could develop a fault'],
     'Risk is the possibility that exposure will harm someone. Hearing loss is the harm here. A fault, excessive noise or '
     'exposure describes a condition that could lead to harm.',
     'F111 RiskCoP Appendix A, risk'),
    ("Wind shifts a Queensland advance sign. You've notified the site supervisor. Who else should hear about the change?",
     'Other traffic controllers',
     ['The traffic management designer', 'The road authority inspector', 'The works scheduler'],
     'TMR recommends telling both the supervisor and fellow controllers about changed conditions. Contact with the designer '
     'does not replace warning the other controllers.',
     'F120 TCASAP 5.8.2 and 5.9.1'),
    ('During a Queensland construction project, which WHS management plan versions can workers assigned construction work '
     'inspect by right?',
     'Original plan and all revisions',
     ['Original plan and latest revision', 'Final draft and all revisions', 'Final draft and latest revision'],
     'The inspection right covers the initial plan and every revised version, including those superseded before you joined. '
     'A preliminary draft is different from the plan first put in place.',
     'F980 WHSR ss310(b), 313(3), (5) and Construction traffic code 2.2'),
    ('At a mid-shift handover, who must personally verify that all Queensland traffic signs and devices are set up '
     'correctly?',
     'The incoming controller',
     ['The outgoing controller', 'The site supervisor', 'The traffic management implementer'],
     'The incoming controller must check the setup of every sign and device before starting. An earlier check by another '
     'person does not transfer this duty.',
     'F130 TCASAP 5.8'),
    ('A controller is a party to a dispute over barriers. Which right does Queensland’s default WHS procedure expressly give '
     'them?',
     'Nominate a personal representative',
     ['Nominate a meeting chair', 'Appoint an independent mediator', 'Appoint a dispute arbitrator'],
     'Each party may nominate someone to help or act on their behalf in resolving the issue. That appointment alone gives '
     'the nominee no power to decide the outcome for everyone.',
     'F977 WHSR s23(1), (4)–(5)'),
    ('Two noisy machines will now run side by side. Each has noise controls. What does Queensland’s code recommend?',
     'Assess exposure from both machines',
     ['Adopt the higher noise rating', 'Average the two noise ratings', 'Apply both existing control plans'],
     'Check whether operating the machines together creates a new or greater risk. Separate controls or a simple average of '
     'existing ratings can miss the effect of combined noise.',
     'F813 RiskCoP 3.1 p. 14, Sep 2026'),
    ('Which pair of changes does TMR specifically mention for controllers watching conditions throughout a Queensland shift?',
     'Sun angle and road user mix',
     ['Sun angle and road spray', 'Cloud cover and road user mix', 'Cloud cover and road spray'],
     'TMR describes shifting shade and changes in the kinds of road users present. Spray and cloud can matter too, but they '
     'do not form the pair in this part of the procedure.',
     'F814 TCASAP 5.9.1 pp. 21-22'),
    ('Four parties resolve a safety issue under Queensland’s default procedure. How many must ask to make a written '
     'agreement compulsory?',
     'One party',
     ['Two parties', 'Three parties', 'Four parties'],
     'Any one party can require a written agreement covering the issue and its resolution. All four must then be satisfied '
     'that the agreement accurately records the resolution.',
     'F981 WHSR s23(1), (6)–(7)'),
    ('A Queensland business revises a reasonable workplace safety procedure. What triggers your specific duty to cooperate '
     'at work?',
     'Notice to workers',
     ['Worker acknowledgement', 'Supervisor approval', 'Safety committee endorsement'],
     'The duty to cooperate applies once the business has notified workers of the procedure. It does not depend on workers '
     'signing an acknowledgement. Duties concerning reasonable instructions and taking care at work apply separately.',
     'F993 WHS Act 2011 s28(c)–(d) and TCASAP 2.7'),
    ('Which part of Queensland’s risk code gives the example of a power cut disabling electrical safeguards?',
     'Estimating the severity of harm',
     ['Estimating the likelihood of harm', 'Identifying the sources of harm', 'Reviewing measures to prevent harm'],
     'The code gives loss of electrical safeguards as an example when estimating severity. A power failure can disable '
     'several safeguards and make the consequences worse. How often the supply fails is a separate question.',
     'F817 RiskCoP 3.2 p. 15, Sep 2026'),
    ('How does Queensland’s risk code classify its example of using remote controls to operate machinery?',
     'Isolation',
     ['Substitution', 'Engineering control', 'Administrative control'],
     'The code lists remote operation under isolation because it separates people from the source of harm. Although a remote '
     'is equipment, the protection in this example comes from distance.',
     'F819 RiskCoP 4.1 p. 19, Sep 2026'),
    ('A Queensland crew rotates between stations to limit time beside noisy plant. Which control is this?',
     'Administrative control',
     ['Engineering control', 'Hazard substitution', 'Personal protection'],
     'Rotation changes how long people are exposed. It does not change the plant or reduce the sound generated by the '
     'machine itself.',
     'F104 RiskCoP 4.1 and 4.2'),
    ('Your agency supplies PPE while a contractor directs you. Under Queensland’s worker duty, whom must you notify when PPE '
     'needs cleaning?',
     'The labour hire agency',
     ['The host contractor', 'The PPE manufacturer', 'The site operator'],
     'When you know PPE used for a remaining risk needs cleaning, notify the business that supplied it. Here the agency '
     'supplied it. The contractor’s safety duties and any site reporting rules still apply.',
     'F978 WHSR ss36(5), 44(1)–(2), 46(1), (4)'),
    ("Under Queensland's control hierarchy, which measure shares a level with substituting a quieter machine?",
     'Fitting an acoustic enclosure',
     ['Limiting time near the machine', 'Providing fitted earplugs', 'Discontinuing the noisy task'],
     'Substitution, isolation and engineering measures share a level. An acoustic enclosure changes the physical protection. '
     'Discontinuing the task removes the source, while time limits and earplugs sit lower.',
     'F103 WHS Regulation ss35-36 and RiskCoP 4.1'),
    ('A Queensland crew fits sound-damping panels to a compressor casing. How does the risk code classify this change?',
     'Engineering control',
     ['Physical isolation', 'Hazard substitution', 'Administrative control'],
     'Damping reduces noise produced by the equipment. The compressor has not been replaced, and the measure does not rely '
     'on moving workers away from it.',
     'F820 RiskCoP 4.1 p. 19, Sep 2026'),
    ('A Queensland contractor engages you for construction beside live traffic. Which document detailing task controls must '
     'it make readily accessible?',
     'Safe work method statement',
     ['Pre-start briefing record', 'Construction risk register', 'Daily site inspection report'],
     'Construction beside a road carrying vehicle traffic is high-risk work. The contractor must give workers it engages for '
     'that work ready access to the safe work method statement, which describes how to apply, monitor and review the '
     'controls.',
     'F983 WHSR ss291(n), 299(2), 303(3) and Construction traffic code 2.3'),
    ('You reasonably fear serious harm from imminent lightning. What is the scope of your Queensland WHS right to stop work?',
     'Your own work, no direction needed',
     ['Your own work, direction required', 'Your crew’s work, no direction needed', 'Your crew’s work, direction required'],
     'You may stop your own work without a representative’s direction if you have reasonable grounds for concern about '
     'serious risk to you from immediate or imminent exposure. Deciding whether to suspend site operations goes beyond this '
     'personal right.',
     'F961 WHS Act 2011 ss83–84 and TCASAP 2.7, 5.20'),
    ('Which torch attachment does Queensland require for approved signalling during a storm in darkness?',
     'Luminous cone',
     ['Reflective sleeve', 'Amber diffuser', 'Coloured lens'],
     'A torch used for this temporary control must carry a luminous cone. A coloured lens changes the beam but cannot take '
     'the place of the specified attachment.',
     'F119 QGTTM7 2.6.9 and TCASAP 5.19-5.20'),
    ('Heavy rain and high winds hit a Queensland worksite without lightning. What does TMR require before continuing traffic '
     'control?',
     'An on-site risk assessment',
     ['A traffic management plan review', 'A formal safety inspection', 'A supervisor’s written clearance'],
     'A heavy storm calls for an on-site risk assessment to decide whether traffic control can safely continue. The '
     'requirement applies even without lightning. Reviewing the existing plan alone cannot establish current safety.',
     'F121 QGTTM7 2.6.9 and TCASAP 5.20'),
    ('Under Queensland WHS law, whose direction excuses you from notifying the business when you stop unsafe work during '
     'lightning?',
     'Your health and safety representative',
     ['Your health and safety adviser', 'Your health and safety manager', 'Your health and safety committee chair'],
     'If you stop on your own initiative because of serious imminent risk, notify the business as soon as practicable. The '
     'exception for a health and safety representative’s direction concerns this notice alone. Remain available for suitable '
     'alternative work and follow applicable incident procedures.',
     'F962 WHS Act 2011 ss83–87 and TCASAP 2.7, 5.20'),
    ('Which two properties does Queensland require for an illuminated wand used with hand signals in storm darkness?',
     'Weatherproof and non-conductive',
     ['Weatherproof and impact-resistant', 'Reflective and non-conductive', 'Reflective and impact-resistant'],
     'The wand must be weatherproof and made of non-conductive material. A reflective finish does not establish weather '
     'protection, and impact resistance says nothing about electrical conductivity.',
     'F119 QGTTM7 2.6.9 and TCASAP 5.19-5.20'),
    ('Under Queensland’s storm procedure, when must controllers return to normal STOP/SLOW bat or PTCD operation?',
     'When the immediate danger passes',
     ['When the weather warning expires', 'When daylight returns to normal', 'When the storm ends completely'],
     'Resume normal control once the storm hazards no longer present an imminent risk. Keep using illuminated wands or '
     'torches where appropriate. The whole storm need not have ended.',
     'F124 QGTTM7 2.6.9'),
]

CHECKS = []
