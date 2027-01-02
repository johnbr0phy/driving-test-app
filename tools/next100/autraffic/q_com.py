Q = [
    ('A Queensland shift starts with sign setup, then station checks. When is the initial radio check due?',
     'Before any duties begin',
     ['During sign installation', 'Between setup and inspection', 'During station inspection'],
     'Confirm charge and operation before beginning any duties. Even sign setup counts. Later checks can be useful but '
     'cannot replace this initial check.',
     'F870 TCASAP 5.7 p17'),
    ("Under employer instructions, what sets the standard radio wording for a Queensland controller's shift?",
     'Agreement at the daily pre-start',
     ['Practice on the previous shift', 'Preference of the receiving crew', 'Terminology used in training'],
     "Use the standard phrases agreed at the pre-start meeting. Previous training or a familiar crew's wording may differ "
     'from what the site has agreed.',
     'F602 TCASAP 5.7 and 5.8.1'),
    ('In Queensland’s bat shuttle release sequence, which action immediately precedes any required follow-up contact with '
     'the other controller?',
     'Show SLOW and signal TO GO',
     ['Confirm the far end shows STOP', 'Recheck the lane behind you', 'Step clear of approaching traffic'],
     'Check the opposing STOP, last vehicle and work area. Move clear, recheck behind and confirm with the other controller '
     'before releasing traffic. Show SLOW and signal TO GO, then make further contact if needed.',
     'F984 TCASAP 5.7, 5.11 and 5.13'),
    ("Whose standards does Queensland's traffic controller procedure specifically cite for two-way radio use?",
     'ACMA',
     ['ATSB', 'NHVR', 'ACCC'],
     'The Australian Communications and Media Authority sets the relevant communications standards. Controllers must comply '
     'with them when using two-way radios, including for short exchanges on site.',
     'F941 TCASAP 5.7, p. 17'),
    ('Which state or territory does Queensland TMR pair with a vehicle number in incident records?',
     'Where the vehicle is registered',
     ['Where the driver is licensed', 'Where the vehicle is garaged', 'Where the operator is based'],
     'Consider recording the registration number and the jurisdiction that issued it. The driver’s licence and the vehicle’s '
     'usual location can point to other states.',
     'F625 TCASAP 6.3 p.37'),
    ('Whose instructions should a Queensland controller follow at a hazardous-load incident under the TMR procedure?',
     'Site supervisor and emergency crews',
     ["Emergency crews and carrier's dispatcher",
      "Carrier's dispatcher and site engineer",
      'Site engineer and site supervisor'],
     'The controller follows directions from the site supervisor, emergency services personnel or both. A dispatcher might '
     'know the freight, but this procedure assigns no such authority to the dispatcher.',
     'F872 TCASAP 6.4 p37'),
    ('A minor crash poses no further danger. After a necessary station move, which area must include the scene?',
     'The traffic control area',
     ['The advance warning area', 'The speed restriction zone', 'The lane closure taper'],
     'For a minor crash within the operation, maintain control and alert the supervisor or team leader. If relocation is '
     'necessary, the new position must cover the crash site.',
     'F618 TCASAP 6.2 p.36'),
    ('A minor Queensland crash risks further damage to plant. Which call must the controller make or arrange?',
     'Relevant emergency service',
     ['Urgent vehicle recovery', 'Road network operations', 'Plant breakdown service'],
     'Continuing risk of property damage triggers emergency contact even without injury. Call or ensure someone else calls, '
     'notify the site supervisor immediately and follow instructions. A recovery call alone is insufficient.',
     'F621 TCASAP 6.2'),
    ('For drivers ignoring directions, which precaution must Queensland crews agree on in advance?',
     'Method of warning workers',
     ['Method of recording plates', 'Location for a relief bat', 'Location for a fallback station'],
     'Agree on a way to alert workers before any driver ignores an instruction. Protect yourself and warn others as early as '
     'possible. Recording a plate serves a later reporting purpose.',
     'F622 TCASAP 6.2'),
    ('After a Queensland safety stop, who may direct a worker to suitable duties at another workplace?',
     'The business they work for',
     ['Their safety representative', 'The workplace safety committee', 'The investigating WHS inspector'],
     'The business or undertaking can direct safe and appropriate duties at either workplace until the worker can resume '
     'normal duties. The worker must remain available for suitable work.',
     'F1001 Queensland WHS Act 2011 ss86–87 and TCASAP 5.11'),
    ('In TMR’s Queensland shuttle failure sequence, what alternative is listed to switching the signal off?',
     'Turn the signal away',
     ['Reposition the stop sign', 'Select flashing yellow', 'Set a permanent red'],
     'In the recommended changeover, first secure the critical approach. Turning the signal away then prevents it giving a '
     'conflicting instruction. Update the warning signs promptly.',
     'F874 TMR5 ch5 1.2 steps 1-3 p68'),
    ("Under Queensland's recommended shuttle changeover, when may repairs to failed portable signals first begin?",
     'Once normal bat operation starts',
     ['Once both units are isolated', 'Once the first bat cycle ends', 'Once both operators take position'],
     'Begin repairs only after normal STOP/SLOW control is operating. Isolating the signals and posting operators can leave '
     'the changeover incomplete. TMR does not require a full cycle first.',
     'F629 TMR5 chapter 5, 1.2 step 5'),
    ('A Queensland WHS prohibition bars your signal operation after a crash. Who must be satisfied repairs resolved the '
     'risk?',
     'A WHS inspector',
     ['The signal technician', 'A safety representative', 'The works supervisor'],
     'While the prohibition applies, keep alternative traffic control in place. An inspector must be satisfied the cause of '
     'the risk has been remedied before the prohibited activity resumes.',
     'F1002 Queensland WHS Act 2011 ss195–197 and TMR ch 5 s1.2'),
    ('Your trained safety representative gives you a lawful oral emergency direction to stop work. When does it apply?',
     'When you receive the direction',
     ['When the business receives notice', 'When the notice goes on display', 'When the business confirms receipt'],
     'Your trained health and safety representative can direct an immediate stop orally on reasonable grounds in this '
     'emergency. Written notice, display and consultation follow as soon as possible. Follow emergency instructions.',
     'F1000 Queensland WHS Act 2011 s85 and TCASAP 6.4'),
    ('Emergency crews are responding to a Queensland hazardous-load crash. To whom should you promptly relay the load type?',
     'Worksite supervisor',
     ['Traffic team leader', 'Safety coordinator', 'Plant coordinator'],
     'Identify the load from a safe position and pass the details promptly to the site supervisor so the appropriate '
     'emergency plan can be used. Do not delay emergency action.',
     'F615 TCASAP 6.2 and 6.4'),
    ('Which emergency number does Queensland’s traffic controller procedure list specifically for mobile phones?',
     '112',
     ['000', '111', '911'],
     'For serious incidents or continuing danger, call 000 or ensure someone else does. The procedure also lists 112 as a '
     'mobile-only alternative. Notify the supervisor immediately.',
     'F893 TCASAP 6.2 p. 36'),
    ('Two Queensland controllers with radios cover paired Type 1 shuttle signals with restricted sight. How should they '
     'divide duties?',
     'One operates, the other reports',
     ['Each controls the nearer signal', 'Each controls the opposite signal', 'One operates, the other times greens'],
     'One operator controls both units. The second controller watches the other signal and its traffic and reports by radio. '
     'Simply timing the greens misses that monitoring role.',
     'F871 TMR5 ch5 2.5.3.2 p73'),
    ('A portable boom fails on a Queensland single-lane shuttle. What does TMR recommend first on the closed-lane approach?',
     'Stop traffic by bat',
     ['Switch off the boom', 'Replace the advance signs', 'Turn the boom away'],
     'The controller first stops vehicles approaching the closed lane with a bat. A brief delay in updating the warning '
     'signs is recognised. Resolve conflicting indications and change the signs promptly.',
     'F628 TMR5 chapter 5, 1.2 steps 1-3'),
    ('From a safe position after a tanker crash, which vehicle display does Queensland TMR identify for hazardous loads?',
     'Emergency information panel',
     ['Container approval plate', 'Dangerous goods licence label', 'Vehicle identification plate'],
     'The procedure illustrates the emergency information panel. Take extra care, identify the load safely and promptly '
     'relay its type to the site supervisor.',
     'F957 TCASAP 6.4 and Figure 6.4'),
    ('Under Queensland procedure, to whom must a controller forward details of an incident needing police investigation?',
     'Supervisor or employer',
     ['Employer or team leader', 'Team leader or implementer', 'Implementer or supervisor'],
     'The controller must send details to the supervisor or employer. Immediate reporting is expected. Notifying another '
     'site worker alone falls short of this requirement.',
     'F608 TCASAP 6.2-6.3 and QGTTM6 7.11'),
    ('No vehicle makes contact. Which action does Queensland TMR expressly list as a near miss at roadworks?',
     'Speeding past a controller',
     ['Parking across the escape route', 'Blocking an advance sign', 'Reversing without a spotter'],
     'Speeding through the worksite or past a controller is a listed near miss. Other unsafe acts may also warrant action, '
     'but the procedure does not name those actions as near-miss examples.',
     'F610 TCASAP 6.1'),
    ("Whose judgement determines whether an event affects operational safety or effectiveness under Queensland's traffic "
     'control incident definition?',
     'Traffic controller',
     ['Team leader', 'Worksite supervisor', 'Traffic management implementer'],
     'The controller judges the operational effect. A supervisor may receive the report, but that does not transfer the '
     'initial judgement.',
     'F611 TCASAP 6.1'),
    ('At Queensland roadworks, insults aimed at whom match TMR’s specific example of a verbal abuse incident?',
     'Traffic controller on duty',
     ['Road worker repairing the verge', 'Driver of the following car', 'Passenger in a waiting car'],
     'TMR specifically lists abuse, insults or threats directed at a traffic controller. An incident can occur without any '
     'collision or injury.',
     'F612 TCASAP 6.1'),
    ('A truck nearly hits a worker. Which detail does TMR particularly emphasise for a near-miss report?',
     'Injuries the truck could have caused',
     ['Time the worker had to react', 'Distance the truck took to stop', 'Speed the truck reached before braking'],
     'Describe what harm could have resulted from the near miss. Speed and stopping distance can help explain events but do '
     'not describe the potential injuries.',
     'F613 TCASAP 6.1 and QGTTM6 7.11'),
    ('An inspector interviews one controller about a workplace incident. Whose consent lets the controller’s safety '
     'representative attend?',
     'The interviewed worker’s',
     ['The site supervisor’s', 'The employer’s delegate’s', 'The investigating officer’s'],
     'For an individual safety interview, the worker can consent to attendance by the health and safety representative for '
     'their work group. Other interview arrangements may have separate rules.',
     'F987 Queensland WHS Act 2011 ss68(2)(c), 69(1), 70(1)(d)'),
    ('No police attention is needed after a near miss. By when should a Queensland controller report the details?',
     'Before the shift ends',
     ['Before the next rest break', 'Before the next shift starts', 'Within one working day'],
     'The controller may report this near miss before finishing the shift. Waiting for the next shift would miss the '
     'deadline. Any urgent protective action comes first.',
     'F608 TCASAP 6.2-6.3 and QGTTM6 7.11'),
    ('After reporting a minor collision verbally in your Queensland control area, what written records does TMR require?',
     'Observation notes and incident report',
     ['Observation notes and shift register',
      'Shift register and vehicle checklist',
      'Vehicle checklist and incident report'],
     'Make sufficient notes of the incident, including your observations, and complete an incident report. A shift register '
     'on its own cannot replace either requirement.',
     'F875 TCASAP 6.2 p36'),
    ('A crash dents a barrier. Which two impacts may a Queensland controller compare in the optional report matrix?',
     'Actual and potential',
     ['Initial and residual', 'Direct and indirect', 'Immediate and delayed'],
     'The matrix can compare what happened with what could have happened. Here the dent is an actual result, while possible '
     'injuries are potential impacts.',
     'F878 TCASAP 6.1 p.35'),
]
