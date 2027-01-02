Q = [
    ('At Queensland roadworks, paperwork starts at 05:50 and continuous control at 06:20. When is relief due at the latest?',
     '08:20',
     ['07:50', '08:05', '08:35'],
     'Relief is due after at most two hours of traffic control. Count from 06:20, when control began. Using the shift start '
     'gives 07:50.',
     'F001 TCASAP 2.9 and QGTTM7 2.4.7'),
    ('After two hours directing Queensland roadworks traffic, you start relief at 10:35. When may you first resume control?',
     '10:50',
     ['10:45', '10:55', '11:05'],
     'The minimum relief period is 15 minutes. Adding that to 10:35 gives 10:50. A return at 10:45 would allow just ten '
     'minutes.',
     'F002 TCASAP 2.9 and QGTTM7 2.4.7'),
    ('How often does WorkSafe Queensland recommend drinking small amounts of water when working in the heat?',
     'Every 15 to 20 minutes',
     ['Every 5 to 10 minutes', 'Every 25 to 30 minutes', 'Every 35 to 40 minutes'],
     'WorkSafe recommends small amounts of water every 15 to 20 minutes in the heat. Discuss water breaks at pre-start. '
     'Drinking water does not replace relief or authorise leaving the station without relief or a supervisor’s direction.',
     'F990 WorkSafe Queensland heat controls, Hydration and TCASAP 2.9, 5.8.1, 5.11'),
    ('You switch directly from bat duty to seated PTCD operation. How does Queensland count the seated time?',
     'It adds to the same control period',
     ['It starts a new control period', 'It counts towards the relief break', 'It pauses the existing control period'],
     'Operating a PTCD while seated still counts as controlling traffic. Add that time to the preceding bat duty when '
     'applying the two-hour limit. Switching tasks gives no relief.',
     'F004 QGTTM7 2.4.7 and TCASAP 2.9'),
    ('A Queensland controller rides to work as a passenger and drives home. Which journeys count in fatigue planning?',
     'Both journeys',
     ['The outward journey only', 'The return journey only', 'Neither journey'],
     'Fatigue planning includes travel to and from the worksite. The time travelling to work counts even though someone else '
     'drives.',
     'F025 TCASAP 2.8'),
    ('After handover you rest for 20 minutes. Which requirement does that meet under TMR’s procedure alone?',
     'Traffic control relief only',
     ['A meal break only', 'Both relief and a meal break', 'Neither relief nor a meal break'],
     'Twenty minutes of rest after handing over meets the minimum relief requirement. Longer rest and meal breaks depend on '
     'the applicable industrial and work health and safety arrangements.',
     'F801 TCASAP 2.9 pp. 8–9'),
    ('After handing over traffic control, which stocktake duty does Queensland exclude from a relief break?',
     'Counting stock standing at one rack',
     ['Counting stock seated at one rack', 'Walking the aisles counting signs', 'Walking between bins checking tags'],
     'The exclusion applies to standing still in one spot. A seated count or a walking inventory can qualify if the '
     'controller has no continuing role directing traffic.',
     'F003 TCASAP 2.9'),
    ('A Queensland construction crew takes a break. Which lane arrangement alone calls for traffic controllers to stay on '
     'duty?',
     'One lane shared by both directions',
     ['One lane open in each direction', 'Two lanes open in one direction', 'Two lanes open in each direction'],
     'The construction code calls for controllers to stay on duty, with relief as needed, when only one lane is open in '
     'total. Traffic hazards also call for controllers to stay, regardless of lane count.',
     'F803 Construction traffic code 7.5 p. 16'),
    ("Besides workload and shift length, which factors does Queensland's construction traffic code list for fatigue?",
     'Previous hours worked and shift timing',
     ['Previous hours worked and break length',
      'Time between shifts and shift timing',
      'Time between shifts and break length'],
     'The code lists previous hours and days worked and the time of day or night. Break length matters to recovery but is '
     'outside this particular list.',
     'F806 Construction traffic code 8.4 pp. 17-18'),
    ('What is the highest blood alcohol concentration Queensland permits while you perform traffic control duties?',
     '0.00%',
     ['0.01%', '0.02%', '0.05%'],
     'Queensland requires zero blood alcohol during traffic control duties. Even a reading below a familiar driving limit '
     'can exceed this work requirement.',
     'F005 TCASAP 2.6'),
    ('What approximate distance does Queensland TMR specify for distinguishing a vehicle in a traffic controller’s eyesight '
     'check?',
     '150 m',
     ['100 m', '200 m', '250 m'],
     'Vehicle recognition is assessed at about 150 metres. Reading identifying details is a separate test with a different '
     'target.',
     'F006 TCASAP 3.1 and QGTTM7 2.3.2'),
    ("Which discs must a Queensland controller distinguish at 250 m in clear daylight under TMR's eyesight standard?",
     'Red and yellow',
     ['Red and green', 'Orange and yellow', 'Orange and green'],
     'TMR specifies red and yellow discs, each 450 mm in diameter. A controller must distinguish them at 250 m on a clear '
     'day.',
     'F008 TCASAP 3.1'),
    ("Which summer period does Queensland's construction traffic code single out for limits on direct sun exposure?",
     '9 am to 3 pm',
     ['8 am to 2 pm', '10 am to 4 pm', '11 am to 5 pm'],
     'The code highlights 9 am to 3 pm as the period of highest summer risk. Limiting exposure then is a precaution, not a '
     'ban on work during those hours.',
     'F807 Construction traffic code 8.3 p. 17'),
    ("Which test does Queensland's traffic control guidance name for otherwise qualified applicants with mild colour "
     'blindness?',
     'Ishihara test',
     ['Farnsworth lantern test', 'City University test', 'Nagel anomaloscope test'],
     'Queensland guidance names the Ishihara test. Mild colour blindness need not prevent the work if the person passes that '
     'test and meets the other requirements.',
     'F027 QGTTM7 2.3.2'),
    ("In clear daylight, what plate reading distance corresponds to Queensland's 6/12 eyesight requirement for controllers?",
     '20 m',
     ['15 m', '25 m', '30 m'],
     'The visual acuity standard corresponds to reading a registration plate at up to 20 metres on a clear day. Recognising '
     'the vehicle itself is a different check.',
     'F028 QGTTM7 2.3.2'),
    ('A supervisor requests drug testing at work. Your employer also requests it. Which request triggers TMR’s on-site '
     'testing duty?',
     'Either request on its own',
     ['Only the supervisor’s request', 'Only the employer’s request', 'Both requests together'],
     'TMR requires participation when requested at the worksite or by the employer. A request at the site does not also '
     'require employer confirmation.',
     'F1010 TCASAP 2.6 p. 7'),
    ("Queensland controllers must hear horns and emergency sirens above which background noise under TMR's procedure?",
     'Normal traffic',
     ['Passing heavy plant', 'Peak traffic', 'Active road machinery'],
     'The reference is ordinary traffic noise. The hearing check does not use the noise of nearby construction machinery as '
     'its benchmark.',
     'F037 TCASAP 3.2'),
    ('At Queensland roadworks, what maximum distance may separate a supervising controller from a trainee using a bat in '
     'live traffic?',
     '3 m',
     ['2 m', '4 m', '6 m'],
     'For live bat practice, the supervising controller must stand within three metres. Standing closer is permitted, but '
     'two metres is not the maximum.',
     'F011 TCASAP 2.10 and QGTTM7 2.2.4'),
    ('Which supervisory duty does TMR specifically list under its clothing rules for Queensland roadworks?',
     'Supervising a controller in training',
     ['Supervising a crew installing signs', 'Supervising a crew checking radios', 'Supervising a team marking lanes'],
     'TMR specifically names supervision of a traffic controller in training. The supervisor must wear the specified '
     'garments even when the trainee handles the bat. Other named duties include bat work and PTCD operation.',
     'F014 TCASAP 4.1 and QGTTM7 2.5.1'),
    ('Without an exemption, which credential must you hold to direct footpath traffic independently at ordinary Queensland '
     'roadworks?',
     'Traffic controller accreditation',
     ['Traffic controller course certificate',
      'Traffic management implementer qualification',
      'Traffic management designer qualification'],
     'Directing traffic on a footpath is a traffic controller function. Without an exemption, you need current controller '
     'accreditation. Completing the course alone does not authorise independent practice.',
     'F023 2015 accreditation regulation ss51,54,55,126A and TCASAP 1,2.3'),
    ('How many trainees may a Queensland traffic controller supervise simultaneously at a live worksite?',
     'One',
     ['Two', 'Three', 'Four'],
     'The limit is one trainee per supervising controller at any time. Alternating duties later cannot justify simultaneous '
     'supervision of two learners.',
     'F030 TCASAP 2.10'),
    ('Which document sets the individual duties a supervising Queensland controller may assign to a trainee within site '
     'rules?',
     'Training agreement',
     ['Placement roster', 'Trainee logbook', 'Competency checklist'],
     'The supervisor must keep assignments within the training agreement between the training organisation and the worksite '
     'manager or registered traffic management organisation. Site approval for a task cannot extend that agreement.',
     'F031 TCASAP 2.10 p. 9'),
    ('Besides your employer, which role alone entitles someone to inspect your accreditation document while you direct '
     'traffic in Queensland?',
     'Client receiving your services',
     ['Trainer who assessed you', 'Supplier of your equipment', 'Auditor checking the layout'],
     'While directing traffic, show the document on request to the person you are doing the work for. Auditing the layout '
     'alone gives no such right under this rule. Authorised officers have separate inspection powers.',
     'F951 2015 accreditation regulation s11(1), (4) and note'),
    ('An accredited Queensland controller is charged with a disqualifying offence. When is written notice to the Chief '
     'Executive due?',
     '14 days after the charge',
     ['7 days after the charge', '21 days after the charge', '28 days after the charge'],
     'Notify the Chief Executive in writing within 14 days of the charge. The deadline runs from the charge even if the '
     'court has yet to decide the case. A conviction while accredited also triggers notice within 14 days.',
     'F952 TCASAP 7.2 p. 38 and QGTTM7 2.3.6'),
    ('Which nearby operation does Queensland TMR specifically rule out for a STOP/SLOW bat position?',
     'Laying hot asphalt',
     ['Cutting concrete joints', 'Grading the shoulder', 'Rolling crushed rock'],
     'The procedure expressly rules out bat duties close to hot asphalt operations. Other activities still need a site '
     'safety check before a station can be used.',
     'F036 TCASAP 2.8'),
    ('At Queensland roadworks, which traffic can one controller manage at once with a STOP/SLOW bat?',
     'One lane from one approach',
     ['Two lanes from one approach', 'One lane from each approach', 'Two lanes from each approach'],
     'Bat control is limited to one lane from one direction at a time. Two parallel lanes still exceed the limit even when '
     'the traffic comes from the same direction.',
     'F038 TMR5 chapter 5, 1.1'),
    ('Where must an accredited controller keep the accreditation document while working at Queensland roadworks?',
     'On their person',
     ['In the station kit', 'In the site office', 'In the work vehicle'],
     'The Queensland procedure requires the controller to carry the document personally. A document stored in a nearby kit '
     'may be accessible but is not being carried.',
     'F812 TCASAP 2.2 p. 6'),
    ('Who must supervise an enrolled Queensland trainee’s bat practice under the exemption for completing an approved '
     'course?',
     'An accredited traffic controller',
     ['An approved traffic control trainer',
      'A qualified traffic management implementer',
      'A qualified traffic control assessor'],
     'The exemption covers a trainee enrolled in an approved course who practises to complete that course under an '
     'accredited traffic controller. Training or assessment credentials alone do not establish that status.',
     'F810 2015 accreditation regulation ss54(b) and 55(b), 20 Nov 2026'),
    ('A controller joins a Queensland crew’s request for a safety committee. What minimum worker count triggers the '
     'collective request rule?',
     'Five workers',
     ['Three workers', 'Seven workers', 'Ten workers'],
     'Count the controller among the five or more workers at that workplace. A health and safety representative can request '
     'a committee separately, and the business can establish one voluntarily.',
     'F1024 Queensland WHS Act 2011 ss7–8, 75(1)(a) and (2), TCASAP 2.7'),
    ('A Queensland controller stops unsafe work. Whose consent does the worker need to ask the regulator for an inspector?',
     'Neither business nor safety representative',
     ['The business alone', 'The safety representative alone', 'Both business and safety representative'],
     'The worker can ask the regulator directly for an inspector to help resolve a stoppage dispute. The business and the '
     'health and safety representative may also ask independently. The regulator decides whether to appoint an inspector.',
     'F1025 Queensland WHS Act 2011 ss83–84 and 89, TCASAP 2.7'),
    ('You present your Queensland accreditation card for inspection. Whom may an authorised officer require to certify the '
     'officer’s copy?',
     'The cardholder',
     ['The issuing clerk', 'The employer’s delegate', 'A justice of the peace'],
     'The authorised officer can require the person responsible for keeping the card to certify the copy as true. As the '
     'cardholder, you must comply unless you have a reasonable excuse.',
     'F1026 Queensland Transport Operations (Road Use Management) Act 1995 s49(1)–(5), accreditation regulation s11 note and '
     'TCASAP 2.2'),
    ('After handover, Alex radios stop orders and Jo files yesterday’s release logs. Both sit. Whose task can count towards '
     'relief?',
     'Jo alone',
     ['Alex alone', 'Both controllers', 'Neither controller'],
     'Jo can file completed records during relief. Alex is still directing traffic by telling other controllers when to stop '
     'vehicles. A seated task counts only if it meets the relief rules.',
     'F003 TCASAP 2.9 p. 8'),
]

CHECKS = [(6 * 60 + 20 + 2 * 60, 8 * 60 + 20), (5 * 60 + 50 + 2 * 60, 7 * 60 + 50), (10 * 60 + 35 + 15, 10 * 60 + 50)]
