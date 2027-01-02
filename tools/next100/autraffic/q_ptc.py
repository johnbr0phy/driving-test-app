Q = [
    ('Which nearby activity rules out using portable signals with wireless communication at Queensland roadworks?',
     'Rock blasting',
     ['Pile driving', 'Tunnel boring', 'Core drilling'],
     'TMR excludes wireless portable traffic signals near blasting operations. Drilling or boring alone does not trigger '
     'that specific restriction.',
     'F128 TMR5 chapter 5, 2.6.1'),
    ('In Queensland’s standard through layout, how far before the portable signal does the STOP HERE ON RED SIGNAL sign go?',
     '6 m',
     ['4 m', '8 m', '10 m'],
     'For traffic passing through the worksite, the required sign goes 6 m before the portable signal in the direction of '
     'travel. Check the approved scheme for any variation.',
     'F302 Q3 4.8 step 2, p. 20 and 5.10.4, p. 74'),
    ('While monitoring Type 1 portable signals at Queensland roadworks, how long should you see yellow?',
     '4 seconds',
     ['2 seconds', '3 seconds', '5 seconds'],
     'Queensland specifies four seconds of yellow for Type 1 units. Check that interval when monitoring the signal sequence '
     'on site.',
     'F974 TMR5 ch. 5, 2.7.2 and 2.8.1, pp. 80, 83'),
    ("The queue is visible but the portable signal's front is hidden. Which alternative does Queensland TMR recommend?",
     "Signal's rear indicator",
     ["Remote's status indicator", "Signal's warning beacon", "Remote's display screen"],
     "The operator should see the device's front face or its rear indicator light as well as the queue. Seeing a command on "
     'the remote does not provide that view of the device.',
     'F305 TCASAP 5.4 and 5.8.3, pp. 15 and 19'),
    ('You’re approved to operate both Queensland shuttle signals alone. Which approach should you work near if both '
     'locations are suitable?',
     'The approach where the lane closes',
     ['The approach carrying more traffic', 'The approach with the longer queue', 'The approach with the steeper gradient'],
     'Favour the approach where the lane closes so you can take over quickly if the signals fail. Stay clear of the units '
     'and the road or shoulder near them. Keep both signals, queues and approaching traffic in view and stay within remote '
     'range.',
     'F306 TCASAP 5.4 p. 15, Q3 5.10.2 and QGTTM7 2.6.2'),
    ('Without a designer variation, which setup does Queensland recommend where feasible and suitable for manual Type 2 '
     'shuttle signals?',
     'Paired units, one remote',
     ['Paired units, two remotes', 'Independent units, two remotes', 'Independent units, one remote'],
     'Pairing with one remote prevents the opposing approaches receiving green together. The recommendation applies where '
     'practical and suitable unless the designer provides otherwise in the traffic guidance scheme.',
     'F307 QGTTM7 2.6.2, p. 5'),
    ('Which timing settings does Queensland explicitly protect from operator override once manual Type 2 signal operation '
     'starts?',
     'Minimum green and all-red',
     ['Maximum green and all-red', 'Minimum green and yellow', 'Maximum green and yellow'],
     'The Type 2 manual operation rule names the configured minimum green and all-red times. The operator controls the '
     'sequence and green duration within those limits. Separate rules govern yellow time.',
     'F851 TMR5 ch. 5, 2.5.3.3, p. 74'),
    ('Both lanes briefly reopen at Queensland works. Combined signals, raised booms and signs stay visible. Which display '
     'does Guide Part 7 require?',
     'Steady green',
     ['Flashing yellow', 'Steady yellow', 'Unlit lanterns'],
     'During this short pause with both lanes open, Part 7 allows the signs and devices to stay in view with signals green '
     'and booms raised. This exception does not cover shutdown or active single-lane shuttle control.',
     'F309 QGTTM7 2.7.3, pp. 7-8'),
    ('What symbol arrangement does Queensland specify to warn drivers of a combined portable signal and boom barrier?',
     'Signals Ahead symbol alone',
     ['Boom Barrier symbol alone', 'Signal and boom symbols together', 'Traffic Controller symbol alone'],
     'The signal controls movement and the boom provides visual support. The device warning uses the Signals Ahead symbol '
     'alone. Include PREPARE TO STOP where required.',
     'F310 Q3 5.10.1 item 15, pp. 69-70 and 5.10.4, p. 74'),
    ('Before changing a portable signal to STOP, which vehicle should a Queensland controller’s position let them identify?',
     'Last vehicle being admitted',
     ['First vehicle already waiting', 'First vehicle on the opposite approach', 'Last vehicle beyond the worksite'],
     'TMR recommends a position where you can identify the last vehicle being let through before you select STOP. Checking '
     'later that it has cleared the works is a separate step.',
     'F311 TCASAP 5.4, p. 15'),
    ('How close must a supervisor stay when a Queensland trainee operates a portable device in live traffic?',
     'Close enough to intervene',
     ['Within three metres of the trainee', 'Within sight of the signal face', 'Within radio range of the trainee'],
     'The supervisor must be nearby and able to intervene. The three-metre limit applies to training with a STOP/SLOW bat. '
     'The portable device rule gives no fixed distance.',
     'F312 TCASAP 2.10, p. 9'),
    ('A raised boom sits behind a Queensland portable signal. Which point determines the STOP HERE ON RED SIGNAL sign’s '
     'position?',
     'The portable signal',
     ['The raised boom', 'The midpoint between them', 'The start of the taper'],
     'Measure upstream from the portable signal. In this combined layout the boom sits slightly farther along the road, so '
     'measuring from it would put the sign too close to the signal.',
     'F302 Q3 4.8 step 2, p. 20 and 5.10.4, p. 74'),
    ('Limited range means two Queensland Type 1 signals operate unpaired. Which controllers need radios when they can see '
     'each other?',
     'Both signal operators',
     ['The upstream operator alone', 'The downstream operator alone', 'Neither signal operator'],
     'Each unpaired signal needs its own controller with a separate remote and a radio. The radio requirement applies even '
     'when the controllers can see each other.',
     'F857 TMR5 ch. 5, 2.5.3.2, p. 74'),
    ('At each manual change of Queensland portable signals, who must ensure all-red allows opposing traffic to clear?',
     'Nominated operator',
     ['Site supervisor', 'Traffic management designer', 'Traffic management implementer'],
     'The nominated operator must allow enough time for opposing vehicles to clear the work area before releasing traffic. '
     'The designer sets the operating parameters.',
     'F975 TMR5 ch. 5, 2.5.6.2, 2.6.1 and 2.7.3, pp. 78-80'),
    ('Besides start-up, which two causes does TMR list for flashing yellow on all Queensland Type 2 portable signals?',
     'A fault or manual selection',
     ['A fault or scheduled shutdown',
      'Manual selection or a fixed-time changeover',
      'Scheduled shutdown or a fixed-time changeover'],
     'TMR lists start-up, faults or failures, and manual selection of flashing yellow on Type 2 systems. The display alone '
     'does not prove a fault or authorise a release.',
     'F853 TMR5 ch. 5, 2.5.6.1, p. 78'),
    ('Queensland uses manual portable signals for shuttles and plant crossings. With machinery clear, where may opposing '
     'approaches show green together?',
     'At plant crossings only',
     ['On shuttles only', 'In either arrangement', 'In neither arrangement'],
     'While plant is held clear, the two road signals at a crossing may show green together. They can also show matching '
     'yellow or red. A single-lane shuttle permits green in just one direction at a time.',
     'F852 TMR5 ch. 5, 2.5.5.1-2, pp. 75-76'),
]
