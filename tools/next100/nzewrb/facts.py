# Fact sheet for nzewrb (EWRB Electrician Theory and Regulations Examinations).
# Every fact traces to a source in sources.md. Tags: TG = MBIE/EWRB Teaching Guidelines for
# Electrician (Nov 2026); GAZ = 2025 Registration Notice; PAPER = EWRB "What paperwork do I need
# to complete?"; CERTNEWS = EWRB certification documentation (Electron, 9 June 2025);
# CERTPAGE = EWRB certification of PEW page; HIGHRISK = EWRB "Is this high-risk work";
# HRDB = EWRB high-risk database page; UNFINISHED = EWRB "can't finish a job"; DESIGN = EWRB
# certified design page; EV = EWRB EV charging notice; UNSAFE = EWRB non-compliant work page;
# SCG = EWRB Supervision Companion Guide; LCPOL = EWRB B-PO-05 limited certificate policy;
# PEWPAGE = EWRB PEW and classes page; TESTEQ = EWRB test equipment page; TESTS = EWRB "What tests
# are required"; POLARITY = EWRB polarity verification pages; MISTAKES = EWRB "Learn from others
# mistakes"; DATA = EWRB data and telecommunication cables page; SAFEWORK = EWRB "How to work
# safely around electricity"; TAG = EWRB testing and tagging notice; DECOM = EWRB decommissioned
# area notice; ECP46 = EWRB ECP 46 notice; LABEL = EWRB switchboard labelling notice;
# UTAH-IM / UTAH-3P = University of Utah ECE 3600 notes; LEC13 = Kuphaldt Lessons in Electric
# Circuits ch 13; MEL-ACM / MEL-CT = Kuphaldt Modular Electronics Learning modules;
# ELEC119 = EWRB Electron Issue 119 (generator connection); WSSITE = WorkSafe NZ quick guide
# Electrical safety on small construction sites (March 2018); LEC-AC = Kuphaldt Lessons in
# Electric Circuits vol II, full PDF (fetched 2026-12-12); CPNOTICE = EWRB Electricity (Prescribed
# Requirements for Competence Programmes) Notice 2023 page; PLPAGE = EWRB Practising Licence page;
# SUPPAGE = EWRB Supervision page; ELEC115 = EWRB Electron Issue 115 (Aug 2022); LCPOL also
# covers B-PO-05 revised June 2026 (fetched 2026-12-12).
# STD4836 = EWRB news notice Standard of the Month AS/NZS 4836:2023 (18 December 2025).

FACTS = [
    # SUP: supply systems, MEN and wiring practice
    ("F001", "SUP", "number", "New Zealand installations are supplied at 230 volts single phase or 400 volts three phase, at 50 Hz.", "EV EWRB EV charging notice 2025"),
    ("F004", "SUP", "condition", "A main neutral fault can make current flow in earth conductors and in metal gas or water pipes.", "SAFEWORK EWRB toolbox ceiling spaces"),
    ("F005", "SUP", "rule", "The main neutral carries the earth fault loop path from the neutral and earth bar back to the star point of the supply transformer.", "MISTAKES EWRB toolbox neutral screen"),
    ("F007", "SUP", "rule", "The neutral of single-phase consumer mains or submains must carry at least the current of the phase conductor.", "MISTAKES EWRB toolbox, AS/NZS 3000 3.5.2"),
    ("F008", "SUP", "rule", "When flexible cord connections could be pulled, the earth conductor is left longest so the active conductors break first.", "MISTAKES EWRB toolbox flexible cord"),
    ("F009", "SUP", "rule", "A knot in a flexible cord is not an acceptable restraint; a restraining device such as a gland relieves strain on the connections.", "MISTAKES EWRB toolbox, AS/NZS 3000 3.7.2.8"),
    ("F010", "SUP", "number", "Telecommunication cables need a permanent separation of at least 50 mm from mains power cables unless a rigid barrier separates them.", "DATA EWRB toolbox segregation table"),
    ("F012", "SUP", "number", "Communication outlets should be at least 200 mm horizontally from any fitting where mains cables terminate, unless a rigid barrier separates them.", "DATA EWRB toolbox segregation table"),
    ("F013", "SUP", "rule", "Low voltage sockets or switches are never mounted on the same faceplate as telecommunication or data outlets.", "DATA EWRB toolbox segregation table"),
    ("F014", "SUP", "sign", "In a shared trench telecommunications go in white conduit and low voltage cable in orange conduit, 50 mm apart.", "DATA EWRB toolbox segregation table"),
    ("F015", "SUP", "condition", "For an EV charging station drawing more than 15 A, the electrician must check the incoming mains will not be overloaded; the consumer switching it on and off is not acceptable load control.", "EV EWRB EV charging notice 2025"),
    ("F016", "SUP", "rule", "A residual current monitoring function in an EV charger is not the same as an RCD.", "EV EWRB EV charging notice 2025"),
    ("F131", "SUP", "rule", "When an installation is supplied from a generator, the MEN link at the main switchboard and any distribution boards is removed; a link left in place trips the generator RCD.", "ELEC119 EWRB Electron 119 generator connection"),
    ("F132", "SUP", "rule", "A generator supply always needs RCD protection on its output, because a generator is unlikely to deliver enough fault current to operate the installation protective devices.", "ELEC119 EWRB Electron 119 generator connection"),
    ("F133", "SUP", "rule", "A generator without its own neutral needs a link between its earth bonding and one output pole to create a neutral, and its metalwork is bonded to the installation main earthing bar.", "ELEC119 EWRB Electron 119 generator connection"),
    ("F134", "SUP", "condition", "When connecting a generator, the incoming supply neutral is treated as a live conductor and is disconnected and insulated along with the actives.", "ELEC119 EWRB Electron 119 generator connection"),
    ("F135", "SUP", "rule", "With a centre-tapped generator, neither active output is earthed: earth bonding is made only at the centre tap, and a 2-pole RCD is fitted as close as possible to the generator output.", "ELEC119 EWRB Electron 119 centre-tapped generators"),

    # SAF: safe working and isolation
    ("F022", "SAF", "rule", "Removing a circuit breaker or taping off a switch does not leave a circuit electrically safe; the circuit must be disconnected from supply.", "UNFINISHED EWRB toolbox"),
    ("F025", "SAF", "rule", "Electricians may not work on live high voltage lines or equipment without the written approval of the asset owner.", "TG 14.4(u)"),
    ("F028", "SAF", "rule", "Electrical appliances used outdoors or in damp situations are supplied from an isolating transformer or through an RCD.", "TG 14.4(i)"),
    ("F029", "SAF", "number", "A 10 mA RCD is considered for areas of increased risk and to protect children against electric shock.", "TG 13.2(j)"),
    ("F030", "SAF", "rule", "RCDs installed for protection against electric shock in New Zealand must be type A.", "TG 13.2(c)"),
    ("F136", "SAF", "rule", "A builder's temporary may be installed, connected, modified or moved only by a licensed electrical worker, and needs a CoC, a Record of Inspection and an ESC before it is used.", "WSSITE WorkSafe small construction sites guide 2018"),
    ("F137", "SAF", "number", "A builder's temporary has a periodic assessment at least every six months, with a Certificate of Verification issued.", "WSSITE WorkSafe small construction sites guide 2018"),
    ("F139", "SAF", "number", "On a construction site the RCD on a PSOA is tested with its test button every day before use, and the PSOA is tested by an electrician at least every three months.", "WSSITE WorkSafe small construction sites guide 2018"),
    ("F140", "SAF", "condition", "A PSOA contains an RCD and an overload circuit breaker; a domestic multi-board has neither and is never used on a construction site.", "WSSITE WorkSafe small construction sites guide 2018"),
    ("F141", "SAF", "number", "A relocatable building or caravan needs a valid Electrical Warrant of Fitness, which lasts four years, before it is connected to power.", "WSSITE WorkSafe small construction sites guide 2018"),
    ("F142", "SAF", "condition", "The supply cord of a relocatable building or caravan does not need testing and tagging if it is RCD-protected.", "WSSITE WorkSafe small construction sites guide 2018"),
    ("F143", "SAF", "condition", "Work on or near live equipment is done live only when it is in the interests of safety and the risk would be greater with the equipment de-energised.", "SAFEWORK EWRB toolbox Don't Work Live"),
    ("F170", "SAF", "sequence", "Prove, test, prove: check the tester on a known live source, test the isolated circuit, then check the tester on the known source again before touching.", "TG 14.2(e) PROVE TEST PROVE"),
    ("F172", "SAF", "number", "A 230 V RMS supply peaks at about 325 V, and insulation must withstand that peak, not the RMS value.", "TG 14.1(b) peak voltages"),
    ("F197", "SAF", "rule", "The low-voltage safe working standard AS/NZS 4836 applies to prescribed electrical work on extra-low voltage equipment as well as low voltage equipment.", "STD4836 EWRB Standard of the Month AS/NZS 4836:2023 (18 Dec 2025)"),

    # TRF: three-phase, transformers and electronics
    ("F035", "TRF", "rule", "In a star connection the line voltage is the phase voltage times the square root of 3, and line current equals phase current.", "UTAH-3P ECE 3600 3-phase notes"),
    ("F038", "TRF", "rule", "Three-phase power is the square root of 3 times line voltage times line current times power factor.", "UTAH-3P ECE 3600 3-phase notes"),
    ("F039", "TRF", "condition", "With a balanced three-phase star load the neutral current is zero.", "UTAH-3P ECE 3600 3-phase notes"),
    ("F040", "TRF", "number", "Single-phase power pulses at twice the supply frequency, 100 times a second on 50 Hz, while balanced three-phase power is constant.", "UTAH-3P ECE 3600 3-phase notes"),
    ("F041", "TRF", "rule", "A delta load is equivalent to a balanced star load whose impedance per phase is one third of the delta impedance.", "UTAH-3P Z delta = 3 Z star"),
    ("F042", "TRF", "rule", "In an ideal transformer, voltage changes in proportion to the turns ratio and current changes in inverse proportion.", "MEL-CT Kuphaldt PT and CT module"),
    ("F043", "TRF", "rule", "A current transformer secondary must never be open-circuited while the primary carries current, because it develops a dangerously high voltage; it is shorted first.", "MEL-CT Kuphaldt, TG 15.3(e)"),
    ("F045", "TRF", "rule", "Passing the primary conductor twice through a window current transformer halves its step-down ratio.", "MEL-CT Kuphaldt PT and CT module"),
    ("F046", "TRF", "rule", "The kVA rating of a transformer is limited by the temperature of its core and windings.", "TG 15.1(f)"),
    ("F047", "TRF", "condition", "An isolating transformer gives maximum safety when only one appliance is connected to it.", "TG 13.3(b)"),
    ("F048", "TRF", "rule", "When two or more appliances share one isolating transformer, their earth continuity conductors are bonded together at the transformer but not earthed.", "TG 13.3(c)"),
    ("F049", "TRF", "definition", "Peak inverse voltage of a semiconductor device is the rating also called VRRM.", "TG 18(g)"),
    ("F050", "TRF", "rule", "Capacitors, chokes and resistors are used to filter the output of rectifier circuits.", "TG 18(p)"),
    ("F158", "TRF", "condition", "An autotransformer uses a single tapped winding, so it gives no electrical isolation between input and output.", "LEC-AC Kuphaldt vol II 9.5 autotransformer"),
    ("F159", "TRF", "rule", "Transformer eddy current losses are reduced by building the core from thin insulated laminations, and hysteresis losses by a low-hysteresis core alloy.", "LEC-AC Kuphaldt vol II ch 9 core losses; TG 15.1(e)"),
    ("F173", "TRF", "condition", "Transformer core saturation is caused by excessive primary voltage, operation at too low a frequency, or DC current in a winding.", "LEC-AC Kuphaldt vol II ch 9 practical considerations"),
    ("F174", "TRF", "condition", "A transformer inrush current on switching on is most severe when it is connected at the instant the source voltage is zero.", "LEC-AC Kuphaldt vol II ch 9 practical considerations"),
    ("F175", "TRF", "rule", "Harmonics in a power system raise transformer core losses, because losses rise with frequency, and can overheat large transformers.", "LEC-AC Kuphaldt vol II ch 9 power capacity"),

    # MOT: motors and starters
    ("F052", "MOT", "rule", "Synchronous speed in rpm is 120 times supply frequency divided by the number of poles.", "UTAH-IM induction motor notes p1"),
    ("F057", "MOT", "definition", "Slip is synchronous speed minus rotor speed, divided by synchronous speed.", "UTAH-IM slip"),
    ("F058", "MOT", "condition", "An induction motor rotor can never reach synchronous speed, because no current is then induced and no torque is produced.", "UTAH-IM point A"),
    ("F060", "MOT", "rule", "Rotor frequency equals slip times supply frequency, so 5% slip on 50 Hz gives 2.5 Hz.", "LEC13 rotor frequency"),
    ("F062", "MOT", "rule", "Reduced-voltage starting uses series resistance, an autotransformer, or star connection at start and delta at run.", "UTAH-IM starting induction motors"),
    ("F063", "MOT", "rule", "Resistance added to a wound rotor at start lowers starting current and raises starting torque, and is shorted out once the motor is running.", "LEC13 wound rotor"),
    ("F064", "MOT", "rule", "Swapping any two of the three supply conductors reverses a three-phase motor.", "MEL-ACM Kuphaldt AC motor module"),
    ("F065", "MOT", "condition", "An induction motor has a lagging power factor that is very low unloaded and improves as load increases.", "LEC13 power factor"),
    ("F066", "MOT", "rule", "In a capacitor-start motor the capacitor is in series with the auxiliary winding only during starting, then a centrifugal switch removes it.", "LEC13 capacitor-start"),
    ("F068", "MOT", "rule", "A permanent split capacitor motor is reversed by switching the capacitor into series with the other winding.", "LEC13 permanent-split capacitor"),
    ("F069", "MOT", "condition", "A single-phase winding alone makes a pulsating field, so a three-phase motor that loses a phase at rest will not self-start.", "LEC13 single-phase induction motors"),
    ("F160", "MOT", "rule", "A capacitor-start capacitor-run motor starts on a large capacitor and keeps a smaller capacitor in series with the auxiliary winding while running.", "LEC-AC Kuphaldt vol II 13.9.3"),
    ("F161", "MOT", "rule", "An AC electrolytic motor-starting capacitor is rated for intermittent duty only, so a run capacitor must be a low-loss non-electrolytic type.", "LEC-AC Kuphaldt vol II 13.9.3"),
    ("F163", "MOT", "condition", "The start winding of a resistance split-phase motor heats so quickly that the motor is unsuited to frequent restarting or slow-starting loads.", "LEC-AC Kuphaldt vol II 13.9.4"),
    ("F177", "MOT", "condition", "A three-phase synchronous motor is not self-starting on a fixed 50 Hz supply; it must be brought near synchronous speed before it locks in.", "LEC13 synchronous motors"),
    ("F178", "MOT", "rule", "An over-excited synchronous motor draws a leading power factor, so it can correct the lagging power factor of induction motors; field excitation adjusts it.", "LEC13 synchronous motors, synchronous condenser"),
    ("F180", "MOT", "rule", "A variable frequency drive lowers the voltage as it lowers the frequency; lower frequency alone cuts reactance, raises stator current and saturates the magnetic circuit.", "LEC13 electronic speed control"),

    # TST: testing and test instruments
    ("F070", "TST", "number", "Insulation resistance testing of a 230 V or 400 V installation needs a test voltage of at least 500 V DC.", "TESTEQ EWRB toolbox"),
    ("F072", "TST", "rule", "Test instruments for low voltage installations should be at least category III; category IV is used on power networks or works.", "TESTEQ EWRB toolbox"),
    ("F075", "TST", "number", "An RCD tester for installation work must be able to test both 30 mA and 10 mA RCDs.", "TESTEQ EWRB toolbox"),
    ("F076", "TST", "sequence", "The AS/NZS 3000 sequence starts with visual inspection, then earth continuity, insulation resistance, polarity and correct circuit connections, then earth fault loop impedance and RCD operation.", "TESTS EWRB toolbox"),
    ("F077", "TST", "condition", "All installation tests can be done without supply except the RCD test and the earth fault loop impedance test.", "TESTS EWRB toolbox"),
    ("F078", "TST", "sequence", "Before live testing, check the MEN link has been replaced and repeat the visual check.", "TESTS EWRB toolbox"),
    ("F079", "TST", "rule", "Mains are never livened for live polarity testing until correct polarity has first been proven with the supply isolated.", "POLARITY EWRB toolbox"),
    ("F080", "TST", "role", "Mains polarity must be independently verified by the installer, the inspector and the person making the connection.", "POLARITY EWRB mains polarity notice 2018"),
    ("F083", "TST", "rule", "Insulation resistance testing can damage semiconductor devices, so they are disconnected or shorted out first.", "TG 18(c), 20(i)"),
    ("F084", "TST", "rule", "A voltmeter reading of 230 V between phase and earth does not prove an earth connection is sound; an earth fault loop impedance test finds high-resistance connections.", "MISTAKES EWRB toolbox earth termination"),
    ("F085", "TST", "rule", "Testing and tagging appliances is not mandatory; the law requires equipment to be electrically safe.", "TAG EWRB notice 2018"),
    ("F086", "TST", "role", "Appliance testing and tagging need not be done by a registered worker, but only a registered and licensed worker may repair faults it finds.", "TAG EWRB notice 2018"),
    ("F146", "TST", "rule", "Leakage current is measured with a high-resolution clamp-on ammeter that reads milliamps.", "TESTEQ EWRB toolbox equipment table"),
    ("F147", "TST", "rule", "The polarity test checks that active and neutral are not transposed, so the neutral is never switched.", "TESTS EWRB toolbox test list"),
    ("F148", "TST", "rule", "The correct circuit connections test checks that neutral and earth are not transposed and that the active and neutral belong to the same circuit.", "TESTS EWRB toolbox test list"),
    ("F149", "TST", "sequence", "After livening, polarity and correct circuit connections are reconfirmed live, switchboard labelling is checked, and fixed-wired appliances get functional and load tests.", "TESTS EWRB toolbox carrying out tests"),

    # CRT: risk categories and certification
    ("F088", "CRT", "definition", "Low-risk work is replacement, repair or maintenance of fittings in an existing installation, such as a switch, socket or RCD.", "HIGHRISK EWRB toolbox"),
    ("F089", "CRT", "definition", "General work is installation work such as new or extended circuits, additions, alterations, rewires and sub-boards.", "PAPER EWRB toolbox"),
    ("F090", "CRT", "definition", "High-risk work includes mains work, solar PV, and work in medical, hazardous and mining areas.", "HIGHRISK EWRB toolbox, ESR reg 6A"),
    ("F091", "CRT", "rule", "A Certificate of Compliance is optional for low-risk work and required for general and high-risk work.", "PAPER EWRB quick guide"),
    ("F092", "CRT", "rule", "A Record of Inspection is required only for high-risk work, while an Electrical Safety Certificate is required for all three risk categories.", "PAPER EWRB quick guide"),
    ("F095", "CRT", "condition", "Replacing a damaged main switch, mains entry or earth electrode on an existing installation is low-risk and needs no inspection.", "HIGHRISK EWRB toolbox"),
    ("F096", "CRT", "condition", "Fitting a higher-capacity MEN switchboard is an alteration and high-risk work that must be inspected.", "HIGHRISK EWRB toolbox"),
    ("F097", "CRT", "condition", "Removing the MEN link at a MEN switchboard for testing is not mains work.", "HIGHRISK EWRB toolbox"),
    ("F098", "CRT", "number", "Certification must be issued as soon as possible and within 20 days of completing the work.", "PAPER EWRB toolbox"),
    ("F099", "CRT", "number", "An Electrical Safety Certificate is issued within 20 working days after the work is connected to supply.", "CERTNEWS EWRB Electron 2025, ESR reg 74C"),
    ("F100", "CRT", "number", "Certification documents are kept for 7 years and produced within 10 working days of a lawful request.", "PAPER EWRB record keeping"),
    ("F101", "CRT", "role", "The person making the final connection issues the ESC and, if they did not do the work, must first sight the CoC and RoI.", "PAPER EWRB final connection"),
    ("F102", "CRT", "rule", "For partly finished work, a CoC is issued stating which parts, if any, are safe to connect, and an ESC only once work is livened.", "UNFINISHED EWRB toolbox"),
    ("F103", "CRT", "number", "A Certificate of Verification is used for an installation that has been disconnected for more than 6 months.", "CERTPAGE EWRB certification forms"),
    ("F106", "CRT", "rule", "Certified designs are mandatory for high voltage installations and for installations done under Part 1 of AS/NZS 3000.", "DESIGN EWRB toolbox"),
    ("F195", "CRT", "condition", "Relocating a switchboard is high-risk work that must be inspected when the mains are extended, jointed or rerouted to reach it.", "HIGHRISK EWRB toolbox"),
    ("F203", "CRT", "number", "When an electrician cannot finish a job, the 20-day limit to provide the CoC runs from the date they are no longer able to complete the work.", "UNFINISHED EWRB toolbox issuing certification"),
    ("F204", "CRT", "condition", "Inserting the supply fuse carrier to power up an installation is not prescribed electrical work; the final connection is the last act of hooking in the mains.", "PAPER EWRB toolbox key terms"),
    ("F205", "CRT", "condition", "If an installation was disconnected from supply while the work was done, the work is complete only once it is reconnected to supply.", "CERTNEWS EWRB Electron 2025, ESR reg 74A(2)"),

    # REG: registration, licensing and supervision
    ("F109", "REG", "number", "Electrician registration needs the theory exam, the regulations exam and a practical, plus 4 years of practical experience and on-job training.", "TG 3; GAZ Schedule 2 item 6"),
    ("F110", "REG", "number", "An Electrical Installer registered for at least 1 year with 1 year of installer experience can meet the Electrician experience requirement.", "TG 3; GAZ Schedule 2 item 6"),
    ("F111", "REG", "rule", "An Electrician must not inspect prescribed electrical work.", "TG 4 Limitations"),
    ("F112", "REG", "rule", "An Electrician needs an endorsed class to work in mining operations, hazardous areas, medical cardiac protected areas or mains parallel generation systems.", "TG 4; PEWPAGE endorsed classes"),
    ("F113", "REG", "number", "An Electrician may supervise no more than 2 people at one time unless they hold the endorsed supervision class.", "SCG supervision limits; TG 4"),
    ("F115", "REG", "rule", "The supervision limit counts trainees, people working under supervision and licensed workers working outside their own limits.", "SCG supervision limits"),
    ("F116", "REG", "condition", "Direct supervision means visual contact or being within earshot, and is used for new or untrained workers and complex or high-risk work.", "SCG direct supervision"),
    ("F119", "REG", "condition", "Remote supervision suits skilled supervisees on jobs where the supervisor cannot always be on site, with lines of communication in place.", "SCG remote supervision"),
    ("F120", "REG", "rule", "When the supervisee is not a trainee, no part of the work may be connected by them; it is certified and connected by an authorised licensed person.", "SCG limitation 2"),
    ("F121", "REG", "rule", "A trainee can never complete or issue a Certificate of Compliance.", "SCG trainee certification; LCPOL 2.5"),
    ("F122", "REG", "rule", "A trainee may complete an ESC for some low-risk work only if the supervisor allows it, and the supervisor signs and dates it with their registration number.", "SCG; CERTNEWS EWRB Electron 2025"),
    ("F124", "REG", "number", "A limited certificate holder should complete Board-approved safe working, testing, first aid and CPR training within three months of the certificate being issued.", "SCG specific requirements"),
    ("F127", "REG", "rule", "A trainee cannot supervise anyone, and a provisional licence holder may work unsupervised but cannot be a supervisor.", "LCPOL 2.5, 2.13"),
    ("F151", "REG", "condition", "A trainee may not complete the ESC for maintenance or repair of work that would normally be high-risk; the supervisor verifies and certifies it.", "SCG trainee certification"),
    ("F152", "REG", "role", "A trainee's supervisor is the person actually supervising the work at the time, not necessarily the person who agreed to oversee their training.", "SCG who is the supervisor"),
    ("F154", "REG", "role", "A worker who is mentored by another electrical worker, rather than supervised, stays responsible for their own prescribed electrical work.", "SCG supervising another licensed person"),
    ("F167", "REG", "rule", "A Board-approved Electrician competency-based training programme, where one is available, replaces the theory, regulations and practical exams and the experience requirement.", "TG 3(e) registration requirements"),
    ("F187", "REG", "number", "To be issued or to renew a practising licence, an Electrician must have passed a Board-approved competence programme for their class, covering electrical safety and first aid with CPR, within the 2 years before applying.", "CPNOTICE EWRB Competence Programmes Notice 2023; PLPAGE"),
    ("F188", "REG", "condition", "A licensed worker supervised for work outside their own limits may test connected work only where there is no direct access to live parts above extra-low voltage.", "SUPPAGE EWRB supervision page"),
    ("F189", "REG", "role", "Wiring a homeowner installs under the homeowner exemption must be tested, certified and connected to supply by an Electrical Inspector, not by an Electrician.", "ELEC115 EWRB Electron 115 homeowner exemption"),
    ("F191", "REG", "condition", "Work on an installation's animal stunning or meat conditioning appliances is high-risk prescribed electrical work.", "LCPOL B-PO-05 9.27 quoting ESR reg 6A(2)(c)"),
    ("F192", "REG", "condition", "Installing fittings that control earth potential rise, such as neutral earth resistors and earth leakage circuit breakers, is high-risk prescribed electrical work.", "LCPOL B-PO-05 9.27 quoting ESR reg 6A(2)(a)(vii)"),
]
