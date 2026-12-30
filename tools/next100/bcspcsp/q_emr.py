"""BCSP CSP practice. Emergency Management."""

CHECKS = [
    (2024+6, 2030),  # EMR-007
]

Q = [
    # Practice form 1
    (
        'A spill response needs a current resource status display and a consolidated incident action plan. Which ICS section handles these duties?',
        'Planning', ['Operations', 'Logistics', 'Finance and Administration'],
        'Planning collects status information and supervises preparation of the incident action plan. Operations develops the tactical portion and manages its execution.',
        'F406 FEMA ICS Review Document pp 17-18',
    ),
    (
        'An employee becomes an evacuation warden under an unchanged plan. When does OSHA require reviewing the plan with that employee?',
        'When the new duties begin', ['At the next annual audit', 'When the written plan changes', 'At the next company drill'],
        "A change in the employee's responsibilities triggers review even if the document stays the same. Waiting for a revision misses the assignment change.",
        'F402 29 CFR 1910.38(f)',
    ),
    (
        'A shop provides employee extinguishers under OSHA distribution rules. What maximum travel distances apply to Class A and B hazards, respectively?',
        '75 feet and 50 feet', ['50 feet and 75 feet', '50 feet and 50 feet', '75 feet and 75 feet'],
        'Class A coverage allows up to 75 feet of travel. The limit from a Class B hazard area is the shorter 50 feet.',
        'F412 29 CFR 1910.157(d)(2) and (4)',
    ),
    ("For a covered shipment using a DOT emergency information provider, whose name or assigned identifier must accompany the shipping paper phone number?",
     "Registered service customer",
     ["Individual driver carrying the load", "Local incident commander", "Dispatcher answering the call"],
     "The registration links the shipment to the emergency information service. The registered party's name or assigned identifier supplies that link, independent of who drives or answers.",
     "F422 49 CFR 172.604(b)(2)"),
    # Practice form 2
    (
        "During a flood response, which ICS officer formally reviews and approves the responders' medical plan?",
        'Safety Officer', ['Liaison Officer', 'Public Information Officer', 'Operations Section Chief'],
        'The Safety Officer has specific responsibility for reviewing and approving the medical plan. The Operations Section Chief directs tactics under the incident action plan.',
        'F404 FEMA ICS Review Document p 16',
    ),
    ("A city and county share authority over a spill. Which ICS structure preserves their authority while setting joint objectives?",
     "Unified Command",
     ["Unity of Command", "Area Command", "Transfer of Command"],
     "Unified Command lets participating agencies agree on objectives while retaining their individual authority. Unity of command concerns each person's reporting to one supervisor.",
     "F408 FEMA ICS Review Document p 8"),
    (
        'A refillable stored pressure dry chemical unit has a 12-year hydrostatic cycle. After a 2024 recharge and hydrotest, when is scheduled emptying due under OSHA?',
        '2030', ['2028', '2029', '2036'],
        'Recharging restarts the six-year maintenance interval for this type of extinguisher. Adding six years to 2024 gives 2030. The 12-year interval addresses hydrostatic testing.',
        'F416 29 CFR 1910.157(e)(4)',
    ),
    ("A retailer is planning violence prevention. Which action limits a robber's potential gain through an administrative control?",
     "Limit cash held at registers",
     ["Install a time-delay safe", "Train staff in de-escalation", "Fit a secure cash transfer tube"],
     "A cash limit is a work practice that reduces the amount within reach. Training addresses confrontation. The safe and transfer tube use physical protection.",
     "F426 CCOHS Violence and Harassment in the Workplace, Preventive measures"),
    # Practice form 3
    (
        'Representatives from several assisting agencies arrive at a wildfire response. Which ICS officer serves as their contact?',
        'Liaison Officer', ['Public Information Officer', 'Incident Safety Officer', 'Planning Section Chief'],
        'The Liaison Officer coordinates contacts with assisting and cooperating agencies. The Public Information Officer handles a different audience.',
        'F405 FEMA ICS Review Document p 16',
    ),
    (
        'An employer must maintain an OSHA emergency action plan. What is the largest workforce eligible for oral communication alone?',
        '10 employees', ['5 employees', '15 employees', '20 employees'],
        'An employer with ten or fewer employees can communicate this plan orally. Larger employers must keep a written plan available for employee review.',
        'F403 29 CFR 1910.38(b)',
    ),
    (
        "A warehouse has energized electrical equipment near ordinary combustibles. What sets OSHA's distribution pattern for Class C extinguishers?",
        'Existing Class A or B risks', ['Equipment voltage class', 'Maximum available fault current', 'Count of energized switchboards'],
        'OSHA bases the distribution on the existing Class A or B pattern. The electrical hazard affects suitability of the agent, while voltage alone does not set spacing.',
        'F413 29 CFR 1910.157(d)(5)',
    ),
    (
        'How must a required DOT hazmat security plan identify the senior official responsible for developing and implementing it?',
        'By position title', ['By full legal name', 'By department code', 'By clearance number'],
        "DOT specifies the senior official's job title. The plan also assigns duties to implementing positions or departments, which serve a different purpose.",
        'F424 49 CFR 172.802(b)',
    ),
    # Practice form 4
    (
        'A ground response needs meals, radio support and medical services for crews. Which ICS section arranges these resources?',
        'Logistics Section', ['Operations Section', 'Planning Section', 'Finance and Administration Section'],
        'Logistics supplies responder services and communications. Operations directs the incident tactics those services support.',
        'F407 FEMA ICS Review Document p 18',
    ),
    (
        'Which principal extinguishing actions match carbon dioxide and dry chemical agents, respectively?',
        'Displace oxygen, interrupt reaction', ['Displace oxygen, cool the fuel', 'Cool the fuel, interrupt reaction', 'Cool the fuel, displace oxygen'],
        'Carbon dioxide displaces oxygen around the fire. Dry chemical powder interferes with combustion and can leave a residue on equipment.',
        'F418 CCOHS Fire Extinguishers, Types',
    ),
    ("A shop produces combustible magnesium shavings weekly. Under OSHA's distribution rule, what is the maximum travel distance to Class D agent?",
     "75 feet",
     ["50 feet", "30 feet", "100 feet"],
     "Weekly generation meets the frequency trigger of at least once every two weeks. The maximum travel distance from the metalworking area is 75 feet.",
     "F414 29 CFR 1910.157(d)(6)"),
    (
        "A carrier's required DOT hazmat security plan remains unchanged. What minimum review frequency applies?",
        'Every twelve months', ['Every six months', 'Every two years', 'Every thirty-six months'],
        'The plan needs review at least annually and revision as conditions require. A year without changes does not extend the review interval.',
        'F425 49 CFR 172.802(c)',
    ),
]
