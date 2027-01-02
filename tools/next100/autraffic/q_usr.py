Q = [
    ('A cyclist and a wheelchair user reach Queensland roadworks requiring roadway control. Whom may the controller direct?',
     'Both road users',
     ['Cyclist alone', 'Wheelchair user alone', 'Neither road user'],
     'A controller can direct both people where traffic control is needed on a roadway. Travelling by wheelchair does not '
     'take someone outside that authority.',
     'F701 QGTTM7 2.2.2, p. 1'),
    ('A Queensland controller directs pedestrians on a footpath by voice. What does Part 7 require for that task?',
     'Neither bat nor PTCD',
     ['Either bat or PTCD', 'PTCD in every case', 'Bat in every case'],
     'For pedestrian access, direct communication or hand signals can be sufficient. A boom can be useful without being '
     'required. Directing vehicles is a separate task.',
     'F702 QGTTM7 2.4.2, pp. 2-3'),
    ('A worksite detour sends pedestrians across a road without crossing facilities. Whom may the assigned controller direct '
     'there?',
     'Pedestrians and drivers',
     ['Pedestrians only', 'Drivers only', 'Neither group'],
     'The controller may stop vehicles and guide pedestrians across at the assigned point. Keep the bat facing drivers at '
     'STOP and use hand signals to direct pedestrians when it is safe to cross.',
     'F703 QGTTM7 2.4.2, p. 3'),
    ('Which festival traffic restriction fits the event example in Queensland’s approved procedure for accredited traffic '
     'controllers?',
     'Closing part of the road',
     ['Banning right turns into the venue', 'Reducing the approach speed limit', 'Restricting heavy vehicle access'],
     'The event example covers a full or partial road closure. A restriction on turns, speed or vehicle types alone does not '
     'establish that the road must close.',
     'F717 TCASAP 1, p. 1'),
    ('Usual path widths are impracticable at Queensland static works. When may an assigned escort replace a pedestrian path?',
     'No safe temporary path is available',
     ['No safe same-side path is available', 'No safe off-road path is available', 'No safe direct path is available'],
     'An escort can replace a path only when no safe temporary path is available and a controller can guide pedestrians '
     'safely. A footpath across the road may still work if there are suitable crossing facilities. Other pedestrian control '
     'duties remain separate.',
     'F881 Q3 4.10.1, p. 35 and TCASAP 5.19, p. 33'),
    ('Vehicle queues clear at Queensland manual portable signals. Which pedestrian measure does TMR list for each approach?',
     'Time spent waiting',
     ['Time spent crossing', 'Number arriving per cycle', 'Number crossing together'],
     'The controller monitoring manual signals with a two-way radio checks pedestrian delay on each approach. People can '
     'still be waiting even when the vehicle queue clears. Crossing time measures something different.',
     'F999 TMR5 ch. 5, 2.8.1, p. 83 and Q3 5.10.1 item 8(e), p. 69'),
    ('A driver ignores SLOW. Which judgements does Queensland’s vision standard link to deciding when to leave the vehicle’s '
     'path?',
     'Speed and distance',
     ['Speed and direction', 'Braking rate and distance', 'Braking rate and direction'],
     'Judge the speed of the approaching vehicle and its distance from you. Put personal safety first, use your planned '
     'escape route if needed and warn others as early as possible.',
     'F719 TCASAP 3.1, p. 10 and 6.2, p. 36'),
    ('With clear sight and working radios, what requires an extra controller upstream of a Queensland single-lane shuttle?',
     'Traffic approaching too fast',
     ['Queues exceeding their forecast length', 'Heavy vehicles arriving in groups', 'Traffic building up between releases'],
     'When drivers approach too fast to stop safely, an extra controller must signal them to slow down in advance. Report '
     'queue length problems to the supervisor. A longer queue alone does not trigger this staffing rule.',
     'F720 TCASAP 5.15, p. 30'),
    ('A bend hides a Queensland queue outside shuttle control. Which directions may an advance controller give approaching '
     'drivers?',
     'Slow down or stop',
     ['Slow down only', 'Stop only', 'Neither direction'],
     'Limited sight of the queue can call for a controller upstream to slow arrivals or bring them to a stop. The procedure '
     'allows that assignment without requiring an extra controller in every such case.',
     'F958 TCASAP 5.16, p. 31'),
    ('Traffic control is active at quiet static works. Visibility to the queue tail falls below Table 2.3’s minimum. What '
     'applies?',
     'Extra protection is mandatory',
     ['Extra protection is advisory', 'Protection depends on traffic volume', 'Protection depends on queue length'],
     'The actual queue tail is visible for less than the applicable minimum, so extra protection is required even with light '
     'traffic. You should raise the sight concern with the supervisor and the other controllers.',
     'F721 Q3 4.8.3, p. 33, TMR5 ch. 1 §2, p. 10 and TCASAP 5.8.2, p. 19'),
    ('Whom does Queensland TMR name for manual activation of an enhanced queued traffic warning sign?',
     'Site traffic controller',
     ['Worksite supervisor', 'Traffic management implementer', 'Traffic management designer'],
     'TMR expressly names a traffic controller for manual activation. This gives the crew a way to warn approaching drivers '
     'of a queue under the site arrangement.',
     'F946 TMR5 ch. 1, 2.2, p. 10'),
    ('Long queues are expected on an 80 km/h Queensland through road. Which temporary zone must cover your relocated SLOW '
     'position?',
     '60 km/h',
     ['40 km/h', '50 km/h', '70 km/h'],
     'Check that the existing temporary 60 km/h zone extends to the new warning position before showing SLOW. As the extra '
     'controller, you check coverage. You cannot change the speed limit yourself.',
     'F883 TMR5 ch. 1, 2.3 item 1, p. 12 and Q3 4.8 step 8, p. 22'),
    ('With the speed limit fixed, which factors guide your yellow-time check on Queensland manual Type 2 portable signals?',
     'Approach gradient and vehicle mix',
     ['Approach gradient and traffic volume', 'Work zone length and vehicle mix', 'Work zone length and traffic volume'],
     'As the nominated operator, consider how the slope and mix of approaching vehicles affect stopping. Work zone length '
     'and traffic volume inform other timings. The designer sets the operating parameters.',
     'F997 TMR5 ch. 5, 2.6.1, Table 2.7.1 and 2.8.1, pp. 79-80, 83 and Q3 5.10.1 items 8(e), 17(a)'),
    ('With adequate sight at Queensland static works, how do a descent and slipperiness each affect extra queue protection?',
     'Consider it for both conditions',
     ['Require it for both conditions',
      'Require for descent, consider for slipperiness',
      'Consider for descent, require for slipperiness'],
     'Slipperiness and a descent can each lengthen stopping distance. Raise either for review and follow the approved '
     'controls for identified risks. Neither factor on its own creates a blanket requirement.',
     'F722 Q3 4.8.3, pp. 33-34'),
    ('The Queensland night scheme specifies flashing lamps on your PREPARE TO STOP sign. How many should you find?',
     'Two lamps',
     ['One lamp', 'Three lamps', 'Four lamps'],
     'Once the designer specifies lamps after assessing the risks, check the assigned sign for a pair, one at each top '
     'corner. The check applies at the start of the shift.',
     'F986 Q3 6.7 item 16, p. 80, QGTTM7 2.7.3, p. 7 and TCASAP 5.8.3, p. 20'),
    ("For Queensland's daytime definition, how far must daylight clearly reveal a person or vehicle between sunrise and "
     'sunset?',
     '150 m',
     ['100 m', '120 m', '200 m'],
     'The procedure uses 150 m to define adequate daylight during that interval. This distance classifies the conditions at '
     "the site. It is separate from a controller's eyesight assessment.",
     'F711 TCASAP 1.3, p. 3'),
    ('Which complete colour choice does Queensland specify for an illuminated wand supplementing a bat at night?',
     'Red or red-orange',
     ['Red or red-yellow', 'Orange or red-orange', 'Orange or red-yellow'],
     'The night procedure lists red and red-orange as alternatives for the supplementary wand. Plain orange and the '
     'red-yellow combination fall outside that list.',
     'F712 TCASAP 5.18, p. 32'),
    ('Which space must stay free of parked work vehicles at a Queensland station, even with clear visibility and escape?',
     'Between the controller and taper',
     ['Between the advance warning signs', 'Beside the predicted queue tail', 'Before the first advance sign'],
     'Keep the space between the controller and the taper free of parked work vehicles, even if visibility and escape are '
     'clear. Check other parking restrictions before using any location.',
     'F886 Q3 5.10.2 p72'),
    ("Under Queensland's temporary storm procedure, how does an illuminated wand signal SLOW in darkness?",
     'Sweep it sideways',
     ['Hold it upright', 'Sweep it vertically', 'Hold it sideways'],
     'The sideways sweep accompanies approved hand signals for SLOW. Holding the wand upright means STOP. Use this exception '
     'only after assessing site risks, when control must continue briefly for public or worker safety without exposure to '
     'nearby lightning.',
     'F715 QGTTM7 2.6.9, pp. 6-7'),
    ('From an approaching driver’s viewpoint, where does TMR particularly warn that flashing vehicle lights can obscure '
     'portable signals at night?',
     'Directly behind the signals',
     ['Alongside the signals', 'Just before the signals', 'Directly below the signals'],
     'A vehicle parked behind the signal can put flashing lights in the background. This can make the signal hard for '
     'approaching drivers to distinguish. Check the view from the approach.',
     'F725 TCASAP 5.3, pp. 14-15'),
    ('During routine checks at Queensland static works, which factor does the guide specify for aligning manual portable '
     'signal displays?',
     'The speed zone',
     ['The road category', 'The approach width', 'The number of lanes'],
     'Part 3 requires regular checks that the signal displays face the right way for the speed zone. The controller '
     'monitoring the signals with a two-way radio checks this both day and night.',
     'F998 Q3 5.10.1 items 8(e), 17(b), pp. 69-70'),
    ('At night the portable signals are lit. Which separate location does Queensland require you to illuminate as well?',
     'The remote operator’s position',
     ['The expected queue tail', 'The first advance warning sign', 'The downstream taper end'],
     'Both the traffic control station and the place where the controller operates the signals must be well lit. If you use '
     'a remote away from the station, check the lighting where you stand or sit.',
     'F724 Q3 5.10.2, p. 73'),
    ('Alongside signs, which pair does Queensland’s night work procedure specifically list as retroreflective at a traffic '
     'control station?',
     'Traffic cones and bollards',
     ['Traffic cones and barricades', 'Guideposts and bollards', 'Guideposts and barricades'],
     'The night work procedure lists retroreflective signs, traffic cones and bollards together. Check the cones and '
     'bollards as well as the signs before starting night duties.',
     'F887 TCASAP 5.18 p32'),
    ('Rain reduces visibility on a Queensland state-controlled road. How does the manual treat a conforming TMR-listed LED '
     'bat?',
     'Optional for better visibility',
     ['Required in poor visibility', 'Restricted to night operations', 'Restricted to emergency duties'],
     'The manual allows an LED-enhanced bat when improved visibility is useful, including in rain or fog. The listing '
     'requirement applies on state-controlled roads. Rain alone does not make the enhancement compulsory.',
     'F714 MUTCD3 4.7.2(e), p. 20'),
]
