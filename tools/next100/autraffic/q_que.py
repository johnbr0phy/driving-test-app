Q = [
    ('Queensland approves stand-alone booms and brief gating on a multilane one-way road. With one remote, what’s your lane '
     'limit?',
     'Two lanes',
     ['One lane', 'Three lanes', 'Four lanes'],
     'With approval for both the equipment and its use, one controller may close two lanes for a short time. Each lane needs '
     'a separate boom, and the controller operates both with the same handheld remote.',
     'F972 TMR5 ch. 5, 2.4, p. 70 and Q3 5.10.2, p. 73'),
    ('About how far ahead of stopped traffic should a Queensland controller stand when holding a multilane queue?',
     '6 m',
     ['3 m', '10 m', '15 m'],
     "Queensland's multilane method uses about 6 m. The 10 m figure from the general guidance is replaced for Queensland "
     'operations.',
     'F503 TCASAP 5.14, pp. 29-30'),
    ('Lane A has stopped. Where should you stand relative to its controller before stopping lane B in the same direction?',
     'Alongside, on the lane B side',
     ['Alongside, on the side away from B', 'Directly upstream in lane A', 'Directly downstream in lane A'],
     'Join the first controller side by side on the side nearer lane B. Stay outside the path of vehicles in B while '
     'signalling them to stop.',
     'F504 TCASAP 5.14, pp. 28-29'),
    ('Queensland controllers stopped lanes A, B then C. After clearance checks, in what order do they withdraw?',
     'C, B, A',
     ['A, B, C', 'B, A, C', 'B, C, A'],
     'Withdraw in the reverse of the stopping order while keeping STOP towards stationary traffic. The last lane stopped is '
     'the first one its controller leaves.',
     'F505 TCASAP 5.14, p. 30'),
    ('Two controllers lose radio contact on a single-lane shuttle. Which additional loss of visibility triggers the '
     'communications staffing rule?',
     'Neither can see the other controller',
     ['Neither can see the opposite taper', 'Neither can see the queue tail', 'Neither can see the whole work area'],
     'The staffing rule combines loss of sight between the end controllers with unavailable two-way radios. Loss of sight to '
     'a queue tail raises a separate warning issue.',
     'F506 TCASAP 5.15, p. 30'),
    ("A queue nears its estimated limit at Queensland static works. Who should receive the controller's initial warning?",
     'Site supervisor',
     ['Traffic management designer', 'Road network officer', 'Senior works inspector'],
     'Alert the site supervisor while the tail is approaching the estimate so contingency action can be considered. The '
     'first warning need not wait until the queue extends beyond it.',
     'F840 Q3 4.8 step 7(a), p. 21'),
    ("For manual bat control, which junctions does Queensland's approved procedure specifically list as requiring extra "
     'controllers?',
     'T-junctions and crossroads',
     ['Roundabouts and T-junctions', 'Y-junctions and roundabouts', 'Crossroads and Y-junctions'],
     'The procedure names T-junctions and four-way intersections when controllers direct traffic at the junction itself. It '
     'does not give a single staffing total for all junctions.',
     'F508 TCASAP 5.15, p. 31'),
    ('Which two examples does TMR give for marking a predicted queue end at Queensland roadworks?',
     'Cone or bollard',
     ['Bollard or barricade', 'Drum or cone', 'Barricade or drum'],
     'A traffic cone or bollard is a suggested marker to help track queue growth. The marker gives the controller a '
     'reference and serves a different purpose from advance warning signs.',
     'F509 TCASAP 5.16, p. 31'),
    ('At a Queensland bat station, which two warning signs may an extra controller move as the queue grows?',
     'PREPARE TO STOP and ROADWORK AHEAD',
     ['ROADWORK AHEAD and DETOUR AHEAD', 'PREPARE TO STOP and SIGNALS AHEAD', 'SIGNALS AHEAD and DETOUR AHEAD'],
     'The assigned extra controller may shift PREPARE TO STOP and ROADWORK AHEAD to maintain the warning distance from the '
     'queue. A detour warning relates to a route change.',
     'F847 TMR5 ch. 1, 2.3 item 1, p. 12'),
    ('Timing changes fail to contain an excessive queue. Who carries out the prepared plan while controllers keep directing '
     'traffic?',
     'Traffic management implementer',
     ['Worksite supervisor', 'Traffic management designer', 'Project safety officer'],
     'The traffic management implementer carries out the prepared contingency plan while controllers keep directing traffic. '
     'The supervisor receives the earlier warning about queue growth.',
     'F512 Q3 4.8 item 7(a)-(d), pp. 21-22'),
    ('For a station within 100 m of normally operating Queensland signals, where does the usual separation range begin?',
     '50 m',
     ['25 m', '40 m', '75 m'],
     'The usual range is 50 to 100 m from the operating signals. The actual separation must still be safe for the site and '
     'the two controls must work together.',
     'F515 TCASAP 5.17, p. 32'),
    ("Before Queensland traffic lights are switched off for controller operation, who must obtain the authority's written "
     'approval?',
     'Worksite supervisor',
     ['Traffic management designer', 'Senior traffic controller', 'Signal maintenance officer'],
     'The worksite supervisor must secure written approval beforehand. A crew briefing or verbal agreement does not meet the '
     'approval requirement.',
     'F516 QGTTM7 2.8.4 and 2.9.8, pp. 9-11'),
    ('Two lanes run the same way. Another controller holds A. When stopping B, where should STOP and your raised palm point?',
     'STOP towards A, palm towards both',
     ['STOP towards B, palm towards both', 'STOP towards A, palm towards B', 'STOP towards B, palm towards B'],
     "Keep STOP directed at the stationary traffic in A. From outside B's moving traffic, present the raised palm to drivers "
     'in both lanes while bringing B to a stop.',
     'F841 TCASAP 5.14, p. 29'),
    ('Which risk from a bat at a Queensland intersection does Guide Part 7 specifically address?',
     'Opposing drivers following its reverse face',
     ['Crossing drivers following its front face',
      'Opposing drivers following its front face',
      'Crossing drivers following its reverse face'],
     'Drivers on the opposite approach may act on the back of a bat intended for another stream. Manage that risk so each '
     'approach follows the direction meant for it.',
     'F518 QGTTM7 2.9.8, p. 10'),
    ('Queensland controllers at a static intersection cannot see one another. Which link must remain available throughout?',
     'Two-way radio contact',
     ['Messages via a supervisor', 'Signals via another controller', 'Site mobile phone calls'],
     "The controllers must stay in radio contact while out of one another's sight. This means keeping the link available "
     'throughout, without having to transmit continuously.',
     'F842 Q3 5.10.2, p. 73'),
    ('You hold lane B where two queues stop unevenly. Which vehicle sets your position with the bat?',
     'Van first in lane B',
     ['Ute second in lane B', 'Bus first in lane A', 'Taxi second in lane A'],
     'Stand ahead of the first stationary vehicle in B, the van. The bus in A may have stopped further forward, but it sets '
     'the reference for the controller holding A.',
     'F503 TCASAP 5.14, pp. 29-30'),
    ('Before Queensland multilane controllers withdraw, who checks behind and checks for people or vehicles entering each '
     'lane?',
     'Each controller for their lane',
     ['First controller for all lanes', 'Last controller for all lanes', 'Adjacent controller for each lane'],
     'Every controller checks the work area behind them and their own lane for approaching or turning vehicles and people. '
     "Another lane's check cannot replace that responsibility.",
     'F843 TCASAP 5.14, p. 30'),
    ('Three lanes are stopped. Controllers C and B have stepped clear. What should they display before A releases traffic?',
     'Neither bat visible',
     ['Both bats showing STOP', 'Both bats showing SLOW', 'Only B showing STOP'],
     "Once clear of traffic, the withdrawing pair put their bats out of drivers' view. The remaining controller gives the "
     'signal that releases all lanes.',
     'F505 TCASAP 5.14, p. 30'),
    ('At normal speeds, which risk from a growing shuttle queue near a blind bend requires an extra controller?',
     'Drivers may lack room to stop',
     ['Drivers may miss the next release', 'Drivers may lose sight of the taper', 'Drivers may overlook the queue marker'],
     'Stopping room can become inadequate as the tail moves towards the bend. Arrange extra cover as soon as drivers may '
     'lack time to stop, even if the tail has yet to reach the bend. A forecast length alone does not establish that risk.',
     'F507 TCASAP 5.15, p. 30'),
    ('Which two vehicle counts does TMR pair when checking queues at portable signals?',
     'Remaining after green and stopped repeatedly',
     ['Waiting before green and stopped repeatedly',
      'Remaining after green and stopped once',
      'Waiting before green and stopped once'],
     'Check how many vehicles remain when green ends and how many stop more than once in the same queue. A count at the '
     'start of green cannot show how many remain after that release.',
     'F848 TMR5 ch. 5, 2.8.1, p. 83'),
    ("Queensland's primary stop warning needs moving mid-shift as a queue grows. Which instructions guide the colleague you "
     'notify while directing traffic?',
     "Designer's contingency plan",
     ["Implementer's contingency plan", "Designer's initial sign layout", "Implementer's initial sign layout"],
     "Notify another suitable person on site to move PREPARE TO STOP under the traffic management designer's contingency "
     'plan. The original layout covers the initial placement. Continue directing traffic while the colleague makes the '
     'adjustment.',
     'F511 TCASAP 5.16, p. 31'),
    ('Timing changes fail to contain a Queensland queue. Without a prepared contingency plan, whose urgent advice is needed?',
     'Traffic management designer',
     ['Traffic management implementer', 'Supervising traffic controller', 'Roadworks superintendent'],
     "Seek the project's traffic management designer for urgent advice when no plan has been prepared. Routine reporting to "
     'the supervisor does not resolve this later escalation step.',
     'F512 Q3 4.8 item 7(a)-(d), pp. 21-22'),
    ('A bend blocks direct signals between a Queensland advance controller and the station. Which contact alternatives does '
     'TMR identify?',
     'Portable radio or another controller',
     ['Portable radio or a plant spotter', 'Warning beacons or another controller', 'Warning beacons or a plant spotter'],
     'Portable communications equipment can link the two positions. An intermediate traffic controller can also maintain '
     'contact where the two controllers cannot signal one another directly.',
     'F522 TCASAP 5.16'),
    ('Approval is in place. Who is responsible for switching Queensland intersection signals off before controllers direct '
     'traffic through?',
     'Road infrastructure manager',
     ['Traffic management implementer', 'Worksite supervisor', 'Senior traffic controller'],
     'The responsible road infrastructure manager must arrange the change to the signals. Approval obtained for the works '
     'does not itself transfer control of the signals to the site team.',
     'F516 QGTTM7 2.8.4 and 2.9.8, pp. 9-11'),
    ('Queensland lights are off. Under approved bat control with single-lane approaches, what is the release pattern?',
     'One approach per turn',
     ['Opposite through streams together', 'All left turns together', 'Adjacent left turns in pairs'],
     'Controllers release one approach at a time. Even apparently compatible left turns from separate approaches belong to '
     'different releases under this manual method.',
     'F517 TCASAP 5.17, p. 32'),
    ('A junction uses independent manual signals on every approach. What staffing and remote arrangement does TMR describe '
     'per approach?',
     'One controller with one remote',
     ['One controller with two remotes', 'Two controllers sharing one remote', 'Two controllers with two remotes'],
     'TMR allows a separate controller to operate the signal on each approach with a single handheld remote. This is one way '
     'to run an intersection where portable units cover every approach.',
     'F973 TMR5 ch. 5, 2.5.3.1, p. 73 and Q3 5.10.1 item 8(b), p. 68'),
    ('One remote controls both main signals at a crossroads. Two minor approaches also use manual portable signals. How many '
     'remotes altogether?',
     'Three remotes',
     ['Two remotes', 'Four remotes', 'One remote'],
     'The main pair uses one remote. Each minor approach has its own signal and needs a separate remote. That makes three in '
     'total.',
     'F845 TMR5 ch. 5, 2.5.3.1, p. 73'),
    ('On the preferred three-panel assembly, where does QUEUED TRAFFIC AHEAD sit relative to the queue symbol?',
     'Beside it, nearer traffic',
     ['Beside it, farther from traffic', 'Directly below it', 'Directly above it'],
     'The preferred arrangement puts the written queue warning next to traffic. The queue symbol sits on the other side and '
     'PREPARE TO STOP occupies the lower panel.',
     'F846 Q3 4.8 step 5, Fig. 4.8(a), p. 21'),
]
