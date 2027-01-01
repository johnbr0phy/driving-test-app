# Sources: Australia licensed electrician theory (Capstone and Licensed Electrician's Assessment), `aucapstone`

Every question in this bank is original, written by Tigertest from the regulator documents,
codes of practice, training package units and textbooks below. No RTO capstone paper, Energy
Safe Victoria sample paper or marking guide, prep company item or past paper was read or used
(the LET sample papers were seen only as titles in search results and were not opened).
Sources were first fetched 2026-12-06 by an earlier run; each source this run re-opened says
"re-fetched 2026-12-12". Facts rest only on sources re-fetched 2026-12-12 (see facts.py tags).

## What the exam is

- Energy Safe Victoria, Undertaking the Licensed Electrician's Assessment:
  https://www.energysafe.vic.gov.au/licensing/training-and-assessments/undertaking-licenced-electricians-assessment
  fetched 2026-12-06, re-fetched 2026-12-12 (page "Reviewed 18 August 2026"; not retired; the
  only change notice is AS/NZS 3008.1.1:2025 in all licensing assessments from 1 July 2026).
  The LEA has three parts, all to be passed for a Victorian electrician's
  licence: Licensed Electrician's Theory (LET, written, "a broad range of electrical knowledge",
  2 hours 15 minutes including reading time), Safe Working Practice (SWP, 50 minutes) and
  Licensed Electrician's Practical (LEP, 4 hours). 75% or higher passes each. LET references
  (own paper copies, tabs and highlighting allowed, no notes): AS/NZS 3000:2018, AS/NZS
  3008.1.1:2017 (2025 edition from 1 July 2026), AS/NZS 3012:2019, AS/NZS 4836:2023 and the
  Electricity Safety (General) Regulations 2019. Silent non-programmable calculator allowed.
  Result 41% to under 75%: wait 14 days before a resit; 40% or lower: conditions may be imposed.
  Apprentices need an RTO "Authorisation to Undertake the LEA" letter.
- Energy Safe Victoria, Electrician's licence (A Grade): https://www.energysafe.vic.gov.au/node/114
  fetched 2026-12-06. UEE30820 is an accepted qualification; LEA completion within 5 years of
  the licence application.
- ERAC, Essential Performance Capabilities for Electricians:
  https://erac.gov.au/licensing/essential-performance-capabilities-for-electricians
  fetched 2026-12-06. The EPCs (first 2001, revised 2014, endorsed 2024) set what an unrestricted
  licence applicant must know; safety-critical capabilities (red in the EPC document) must be
  covered in a final assessment before an unrestricted licence is issued. The 2024 EPC PDF itself
  was not opened (its link was not returned by a search). Not re-fetched this run; landing
  context only, no fact.
- Training Accreditation Council WA, 2012 Strategic Industry Audit of qualifications which lead to
  an electrician's licence in Western Australia: https://wa.gov.au/media/37872/download
  fetched 2026-12-06. Describes the Capstone Assessment as the final safety assessment in the last
  months of the apprenticeship, with mandated written and practical parts covering the critical
  EPC items; evidence of passing is required before an electrician's licence is issued. Not
  re-fetched this run; landing context only, no fact.
- NSW Government, Electrical work licences (search result summary only): 6077AC Capstone
  Assessment under the superseded UTE31199. Not used for any fact.

## Outline (topics in scope)

- training.gov.au, UEE30820 Certificate III in Electrotechnology Electrician, Release 6
  (8 February 2023): https://training.gov.au/assets/UEE/UEE30820_R6.pdf fetched 2026-12-06.
  Not re-fetched this run; used for no fact.
  Core units and the link to the ERAC EPCs for an unrestricted electrician's licence.
- training.gov.au, UEEEL0039 Design, install and verify compliance and functionality of general
  electrical installations, Assessment Requirements Release 2:
  https://training.gov.au/TrainingComponentFiles/UEE/UEEEL0039_AssessmentRequirements_R2.pdf
  fetched 2026-12-06, re-fetched 2026-12-12 (PDF text; generated 8 February 2023; the unit itself
  is now Release 3, December 2024, a typographic fix to prerequisites only:
  https://training.gov.au/TrainingComponentFiles/UEE/UEEEL0039_R3.pdf, fetched 2026-12-12).
  Tag "UEEEL0039". Re-check also gave: the correct-connections test looks for short circuits
  between conductors, transposed conductors that could energise the earthing system or exposed
  conductive parts, and interconnection between circuits; RCD verification includes isolation of
  all switched poles; knowledge of three phase generation, phase sequence and three phase power.
  Used as the topic outline: safe isolation and test for dead, rescue and HV
  dangers, d.c. and a.c. circuits, Wiring Rules fundamentals, earthing and MEN, control and
  protection including RCDs, SELV and PELV, cable selection (AS/NZS 3008.1.1), damp situations
  and bonding, construction sites (AS/NZS 3012), consumers mains and switchboards, motors and
  transformers, verification and mandatory testing (AS/NZS 3017), documentation, commissioning
  and fault finding. Gave the list of mandatory tests: earth continuity, insulation resistance,
  polarity, correct circuit connections, earth fault-loop impedance and RCD operation.

No owner publishes topic weights for the LET or for any state's Capstone. The practice tests
weight five areas by how much of the UEEEL0039 knowledge evidence and the LET reference list
each covers (see spec.json blueprintComment).

## Standards and law (the facts come from these)

AS/NZS 3000, 3008, 3012, 3017 and 3760 are paid standards and were not read. Their rules appear
here only as quoted or summarised by a regulator in the documents below.

- SafeWork NSW, Code of Practice: Managing electrical risks in the workplace (August 2019, based
  on the Safe Work Australia model code):
  https://www.safework.nsw.gov.au/__data/assets/pdf_file/0010/50230/Managing-electrical-risks-in-the-workplace-COP.pdf
  fetched 2026-12-06, re-fetched 2026-12-12 (PDF text read in full: still the August 2019 edition
  SafeWork NSW serves; every COP fact in facts.py re-checked word for word). Tag "COP". Extra-low and high voltage limits (Foreword, 1.1); inspection
  and testing intervals for higher-risk environments and hire equipment, records and tags (3.2);
  RCD operation, Type I and Type II ratings and trip times, RCD testing and faulty RCDs (3.4);
  test for dead and proving testers, cutting cables and CT secondaries (4.1, 4.2); isolation
  steps, personal locks, danger and out-of-service tags, shift change (5, 5.1); restoring power
  and tests after restoring (5.3); energised work exceptions, preliminary steps, safety observer,
  SWMS and record keeping periods (6.1 to 6.3); conductive materials, barriers (6.3); de-energised
  fault finding first (6.4); ladders, scaffolds, insulating mats (8.2, 8.3); test instrument
  categories and proximity testers (8.4); PPE (8.5).
  Re-read 2026-12-06 (same URL, PDF text) for the replacement facts F034 to F038 and F430 to
  F434: resuming work after a shift change and the out-of-service tag (5.1); re-testing a cut
  conductor lifted from earth (5, re-testing); carrying long devices in switchrooms (8.2); a faulty
  indicator reads zero (8.4); non-conductive and steel toe cap footwear (8.5); commercial cleaning
  equipment every 6 months, pass-fail tester competency, colour-coded tags (3.2); no record for
  daily RCD tests (3.4); tests before restoring supply to new, altered or repaired equipment (5.3).
  Re-read 2026-12-12 (same URL, returned by a search this run; PDF text, still the August 2019
  edition) for the facts added after the fact gate's cuts: danger tags removed only by their
  signatories and the point of isolation under the control of the person doing the work (5.1),
  F050 and F054; energised work only where the risk to those affected by a supply interruption
  is higher than the risk to the electrical workers (6.1), F051; the marked, unobstructed,
  quick-to-operate isolation point and its supply-side-of-main-switch exception (6.2), F052;
  barriers of wood or plastic or correctly earthed steel (6.3, safety barriers), F053; RCD
  exceptions in hostile operating environments: no more than 50 V a.c., d.c., isolating
  transformer, non-earthed socket on an isolated winding portable generator (3.4), F340.
  Re-read 2026-12-12 a second time (same URL, returned by a search this run; PDF text, August
  2019 edition) for the SAF facts added after fact gate round 2 left the segment short: order of
  the isolation steps (5), F450; stand-by, generator, photovoltaic and auxiliary sources (5),
  F451; removing and tying back conductors where a switch cannot be locked (5), F452; clip,
  screw, bolt or pin only with danger tags and permit systems (5.1, locking off), F453; temporary
  bonds and short-circuiting devices removed before restoring supply (5.3), F454.
- Queensland Electrical Safety Regulation 2026 (current as at 20 November 2026):
  NOT RE-OPENED 2026-12-12 (search budget): its facts were dropped from facts.py this run.
  https://www.legislation.qld.gov.au/view/whole/pdf/inforce/current/sl-2026-0113
  fetched 2026-12-06. Tag "QLD ESR". s 28 safety switch for domestic sockets within 90 days of
  possession; s 33, 34 roof space work; s 130 workplace safety switch testing; s 140 construction
  tags; s 196 to 198 energised equipment and isolation devices not under sole control; s 203
  safety observer; s 207, 208 testing after electrical work and certificate kept 5 years; s 211
  rescue and resuscitation competence.
- SafeWork NSW, Electrical practices for construction and demolition sites fact sheet
  (AS/NZS 3012:2019):
  https://www.safework.nsw.gov.au/resource-library/construction/electrical-services/electrical-practices-construction-and-demolition-sites-fact-sheet
  fetched 2026-12-06, re-fetched 2026-12-12 (page states it explains AS/NZS 3012:2019; no page
  date; a search summary claiming it still cites the 2010 edition was checked and is wrong).
  Tag "SWNSW 3012". Re-check confirmed every figure in facts.py; also portable RCD operating time
  under 300 ms; amenities and site office equipment every 3 months; auxiliary socket assembly
  supply cable at least 4 mm2; transportable structure socket at least IPX4 and RCD protected.
  The extension lead length table was scrambled in the fetched text and was left out. Inspection and test intervals, RCD tests, construction
  wiring marking, mechanical protection heights, festoon lighting, auxiliary socket heights,
  extension leads, switchboards, lighting levels, lift shafts, transportable structures.
- SafeWork NSW, Schedule of test results (construction sites, AS/NZS 3012:2019):
  NOT RE-OPENED 2026-12-12 (search budget): its facts were dropped from facts.py this run.
  https://www.safework.nsw.gov.au/__data/assets/pdf_file/0018/1411920/Schedule_of_test_results.pdf
  fetched 2026-12-06. Confirms the test columns recorded on site.
- SafeWork NSW safety alert, Electrical hazards from metallic water and gas services (19 May 2025):
  NOT RE-OPENED 2026-12-12 (search budget): its facts were dropped from facts.py this run.
  https://www.safework.nsw.gov.au/safety-alerts/safety-alerts/electrical-hazards-from-metallic-water-and-gas-service
  fetched 2026-12-06. Bridging conductor of 70 A or more; earth wires disconnected only by a
  licensed electrical contractor.
- ERAC advisory note, Residual Current Devices, AS/NZS 3000:2018 Amendment 2 (version 2,
  19 July 2023): https://www.erac.gov.au/wp-content/uploads/2023/07/ERAC-Advisory-Note-Type-A-RCDv2.pdf
  fetched 2026-12-06, re-fetched 2026-12-12 (PDF text, still version 2 of 19 July 2023). Tag "ERAC RCD". Type AC banned from 1 May 2023; Type A, B, F; where the ban
  applies; replacements of equipment; existing Type AC; RCM or approval number.
- ERAC advisory note, Alterations and RCDs, clause 2.6.3.2.5 (23 March 2022):
  https://www.erac.gov.au/wp-content/uploads/2022/05/ERAC_AdvisoryNote_RCDsClause2.6.3.2.5.pdf
  fetched 2026-12-06, re-fetched 2026-12-12 (PDF text, version 1 of 23 March 2022; example 3
  also counts replacing a single socket outlet with a multiple socket outlet assembly as a
  repair). Tag "ERAC ALT". Only altered circuits need RCDs; switchboard replacement;
  like-for-like replacement is a repair; RCD at the origin of the final sub-circuit.
- Building Commission NSW advisory notes (all fetched 2026-12-06, re-fetched 2026-12-12 from the
  links on the residual-current-device-compliance page; dates as given on each page), base
  https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/electrical-standards-rules-and-notes/
  - switches-and-sockets-wet-areas (2/2021, updated August 2025; re-fetched 2026-12-12). Tag "NSW WET". Switches and
    sockets not permitted in zones 0 and 1; IPX4 for switches in zone 2; basin and bath or shower
    clearances (0.15 m side and 0.4 m above a basin; 0.6 m from a bath or shower screen entry).
    The fetched table for zones 2 and 3 was garbled, so socket-outlet rules for zones 2 and 3
    were left out.
  - equipotential-bonding-showers-and-bathrooms (7/2023, November 2023; re-fetched 2026-12-12).
    Tag "NSW BOND". Reinforcing bonded with a 4 mm2 conductor; tie-wires an adequate bond; one
    connection enough if the reinforcement is connected together.
  - residual-current-device-compliance (2/2025, updated 25 March 2025; re-fetched 2026-12-12).
    Tag "NSW RCD". Type A detects a.c. and pulsating d.c. faults up to 6 mA; Type B for higher
    d.c. leakage such as EV chargers and solar inverters; d.c. leakage can saturate a Type AC
    RCD's core so it misses even normal a.c. faults.
  - location-and-identification-of-main-switch (3/2021, updated August 2025; re-fetched
    2026-12-12). Tag "NSW MAIN". Safety services lock need not be a distributor's lock; on a
    separate outbuilding board only labelling, no locking.
  - heat-pump-installations-for-electrical-work (1/2025, updated 14 March 2025; re-fetched
    2026-12-12). Tag "NSW HP". Type A RCD for new or upgraded heat pump circuits; each unit its
    own local isolator; isolator lockable in the off position. 30 mA RCDs on domestic
    final sub-circuits; water heater isolating switch rules.
  - electrical-installation-safety-inspection-instructions-after-a-flooding-event (4/2023).
    Re-fetched 2026-12-12 (4/2023). Tag "NSW FLOOD". Switches on and plug-in appliances removed
    before testing; visual checks and the order of tests; failed part isolated and tagged off.
  - protection-of-cable-through-metallic-structures (5/2023, updated August 2025; re-fetched
    2026-12-12). Tag "NSW CABLE". Apertures in metal bushed or shaped; cable fixed next to the
    aperture where likely to be disturbed.
  - alterations-to-electrical-installations (3/2026, issued 6 October 2026), fetched 2026-12-12.
    Tag "NSW ALT". Alteration versus repair; element hotplate to induction hotplate of the same
    rating and storage water heater to heat pump are alterations; same-capacity same-rating
    water heater in the same place is a repair; existing protective devices affected are assessed.
  - residual-current-device-rcd-protection-battery-energy-storage-systems-bess (3/2025, updated
    20 August 2025), fetched 2026-12-12. Tag "NSW BESS". Adding an alternative supply is an
    alteration; 30 mA RCDs at the switchboard where the final subcircuit originates; Type AC not
    compliant there.
- Energy Safe Victoria, Battery installation: neutral continuity and MEN connection (EIS 004):
  https://www.energysafe.vic.gov.au/industry-guidance/electrical/electrical-technical-information/eis-004-battery-installation-neutral-continuity-and-men-connection
  fetched 2026-12-06, re-fetched 2026-12-12 (page "Reviewed 16 December 2025"). Tag "ESV EIS004".
  Neutral and earth not in parallel (AS/NZS 3000 cl 7.3.8.1.1(c)); reg 208 MEN locations;
  inverter-made MEN in backup mode not allowed and must be disabled; Test One (clamp meter, earth
  current zero) before Test Two (zero volts main earth bar to alternative neutral, about 230 V to
  alternative active); de-energised continuity test may pass and still fail in backup mode;
  manufacturer instructions that conflict with the standards are not followed.
- Energy Safe Victoria, EIS 008 Multiple mode inverters, RCD protection requirements:
  https://www.energysafe.vic.gov.au/industry-guidance/electrical/electrical-technical-information/eis-008-multiple-mode-inverters-rcd
  fetched 2026-12-12 (page "Reviewed 16 December 2025"). Tag "ESV EIS008". RCDs on final
  subcircuits supplied from a multiple mode inverter's stand-alone or backup port, of a type that
  works on that port's waveform (AS/NZS 4777.1:2024 cl 5.3.6.4); a circuit moved to an alternative
  supply counts as altered; with partial backup only the circuits on the backup port are altered.
- Energy Safe Victoria, EIS 001 Temporary switchboards:
  NOT RE-OPENED 2026-12-12 (search budget): its facts were dropped from facts.py this run.
  https://energysafe.vic.gov.au/industry-guidance/electrical/electrical-technical-information/eis-001-temporary-switchboards
  fetched 2026-12-06. Tag "ESV EIS001". Victorian construction site consumer's mains protection.
- Energy Safe Victoria, Electricity Safety (General) Regulations (electricians' toolkit summary):
  https://www.energysafe.vic.gov.au/industry-guidance/electrical/electricians-toolkit/electricity-safety-general-regulations
  fetched 2026-12-06, re-fetched 2026-12-12 (page "Reviewed 15 April 2025"). Tag "ESV ESGR".
  Re-check confirmed: reg 214 construction site mains (WSX3 protection from where mains leave
  the ground to within 100 mm of the enclosure entry); reg 218 zone diagram and warning; reg 228
  new consumer's mains at least 50 megohms with a 500 V d.c. tester (Table 228 allows lower values
  for underground mains longer than 50 m); reg 240 low voltage testing to Part 8 of AS/NZS 3000;
  reg 245 inverter connects more than 60 s after the main switch closes, disconnects in under 2 s
  after it opens; reg 253 inspector physically present. Victorian rules: consumer's mains insulation resistance of
  at least 50 megohms at 500 V d.c.; inverter connect and disconnect times; zone diagram warning
  for multiple supplies; inspectors present before signing. The regulation text itself could not
  be fetched (legislation.vic.gov.au check rate-limited).
- Energy Safe Victoria, Licensing FAQ, Electrical installation:
  https://www.energysafe.vic.gov.au/licensing/frequently-asked-questions/electrical-installation
  fetched 2026-12-12 (page "Reviewed 24 May 2024"). Tag "ESV INST". The six mandatory tests
  before connection (earthing system continuity and earth resistance, insulation resistance,
  polarity, correct circuit connections, earth fault-loop impedance, RCD operation) plus a visual
  inspection; isolating switch for an open electric cooking surface within 2 m of it, not on the
  appliance, and not within 150 mm of the edge of an open cooking surface; Victoria: prescribed
  work inspected by an LEI within eight business days and before connection to supply.
- WorkSafe NT electrical test check list (search result) returned HTTP 403; not used.
- Energy Safe Victoria, FAQ Electrical safety inspections and testing:
  NOT RE-OPENED 2026-12-12 (search budget): its facts were dropped from facts.py this run.
  https://www.energysafe.vic.gov.au/industry-guidance/electrical/frequently-asked-questions/electrical-safety-inspections-and-testing
  fetched 2026-12-06. Tag "ESV FAQ". Victorian rental safety checks every two years to AS/NZS 3019
  section 4; COES not the record of a safety check; rental RCD and circuit breaker requirement.
- WA Building and Energy, Guidance note: MEN connection and earth fault loop impedance
  verification (August 2023): https://wa.gov.au/media/56469/download
  fetched 2026-12-06, re-fetched 2026-12-12 (same text, dated August 2023, linked from
  Building and Energy's "Electrical technical guidance" page, last updated 31 August 2026:
  https://www.wa.gov.au/government/multi-step-guides/information-electrical-licence-holders/electrical-technical-guidance).
  Tag "WA MEN". Why an MEN matters; visual check of the MEN; an acceptable
  EFLI reading indicates an intact MEN; WA test records kept at least five years.

## Electrical theory

- OpenStax, University Physics Volume 2, chapter 15 key equations (a.c. circuits):
  https://openstax.org/books/university-physics-volume-2/pages/15-key-equations
  fetched 2026-12-06, re-fetched 2026-12-12 (16 equations; power factor appears as cos phi in the
  average power equation). Tag "OSUP2 15". rms values, reactance, impedance, phase angle, power and
  power factor, resonance, transformer ratios.
- OpenStax, University Physics Volume 2, chapter 10 summary (d.c. circuits):
  NOT RE-OPENED 2026-12-12 (search budget): its facts were dropped from facts.py this run.
  https://openstax.org/books/university-physics-volume-2/pages/10-summary
  fetched 2026-12-06. Tag "OSUP2 10". Series and parallel resistors, Kirchhoff's rules, voltmeter
  and ammeter connection.

- Tony R. Kuphaldt, Lessons In Electric Circuits Vol. II (AC), Polyphase AC Circuits, 7.05
  Three-phase Y and Delta Configurations (open textbook, GNU FDL 1.3, LibreTexts Workforce mirror):
  https://workforce.libretexts.org/Bookshelves/Electronics_Technology/Electric_Circuits_II_-_Alternating_Current_(Kuphaldt)/07%3A_Polyphase_AC_Circuits/7.05%3A_Three-phase_Y_and_Delta_Configurations
  fetched 2026-12-12. Tag "LEC 3PH". Balanced star: line voltage = phase voltage x root 3, line
  current = phase current; balanced delta: line voltage = phase voltage, line current = phase
  current x root 3; an open delta winding raises current in the other windings with load voltage
  and current unaffected; line and phase voltage defined.

- OpenStax, University Physics Volume 2, chapter 10 key equations (d.c. circuits):
  https://openstax.org/books/university-physics-volume-2/pages/10-key-equations
  fetched 2026-12-12. Tag "OSUP2 10KE". Series and parallel equivalent resistance, junction and
  loop rules, capacitor time constant tau = RC.
  Re-opened 2026-12-12 after the fact gate cut F122, F127 and F128 left THY short: the page lists
  terminal voltage V = emf - I r and capacitor charging current I = (emf/R) e^(-t/RC); added F130
  and F131 from those two equations.

## What could not be confirmed

- The text of AS/NZS 3000:2018 Section 8 values (insulation resistance minimum for general
  circuits, earth continuity limits, maximum earth fault-loop impedance table) could not be read
  from an owner or regulator document; only search snippets and training-provider pages gave
  them. Left out.
- Voltage drop limits, cable current-carrying capacity and derating figures (AS/NZS 3008.1.1),
  downlight clearances, three-phase relationships and motor starting figures: no regulator page
  could be read. Left out.
- The Capstone theory paper format (question count, time, pass mark) in NSW, Queensland, WA and
  other states: set by each RTO and not published. The 75% pass mark and 2 hour 15 minute time
  used on the landing are Victoria's LET figures from Energy Safe Victoria.

- Building and Energy WA, Code of Practice for persons working on or near energised electrical
  installations (November 2017): https://www.wa.gov.au/media/56554/download?inline fetched
  2026-12-12 from the WA technical guidance page. Read; it repeats the national code on safety
  observers and PPE, so no fact rests on it.
- Still not confirmed this run (2026-12-12): AS/NZS 3000 Section 8 limits, AS/NZS 3008.1.1 voltage
  drop, current ratings and derating, and maximum demand. The free documents searched only point
  to the paid clauses; no fact or question uses them.

## Changes in the 2026-12-12 rebuild

- Every fact was re-checked against a source re-opened today. Dropped because their source was not
  re-opened: Queensland regulation facts, the SafeWork NSW water pipe alert facts, ESV EIS 001 steel
  tube thickness, ESV rental safety check facts, and the UEEEL0039 functional-testing wording that
  the re-read did not support.
- Dropped by the level test: test record keeping, tag colour codes and tester competency (records
  and employer duties), commercial cleaning interval, the faulty-indicator fact (restates the
  prove-test-prove sequence), personal locks for several workers (not in the re-read text), and the
  supply-side isolation exception (its "third dot point" could not be pinned to one rule).
- Added from today's sources: re-test on return, conductive materials, PPE, cable cutting
  precautions (COP); Type A, B and F rules, heat pump, alternative supply and alteration cases
  (NSW notes, ESV EIS 008); cooktop isolator distances and the six mandatory tests (ESV INST);
  correct-connections and RCD pole checks (UEEEL0039); three phase star and delta relations (LEC).
- topics.json added (Tigertest's own topic spread; no owner weights exist).

## What was left out

- State-only rules appear only with the state named in the stem (Victoria, Queensland, NSW,
  WA), and only from that state's regulator.
- Fees, penalty amounts, licence classes and booking rules.
- Overhead line exclusion zones and service and installation rules (they vary by state and
  distributor).
- Rescue first aid steps that common sense answers (check for danger, call 000).

## Fact gate round 2 (2026-12-12)

- Cut, as the round 1 gate asked: F002, F029, F030, F037, F040, F041, F101, F203, F211, F221,
  F239, F242, F245, F339, F408, F409, F410, F411, F441. No replacements were written.
- Per-test counts rebalanced to fit the remaining facts (Tigertest's own weights, no owner
  weights exist): safe work 9, RCDs and MEN 13, wet areas and construction 12, testing 8,
  theory 8. The high voltage topic (one fact left) folded into energised work.

## SAF top-up after the second deferral (2026-12-12)

Six new SAF facts (F460 to F465), all from Western Australia's regulator and named WA in the fact
(questions on them must name WA). None re-adds or rewords a fact in GATE_CUTS.md.

- Building and Energy WA, Safe working guidelines for electrical workers and apprentices 2025:
  https://wa.gov.au/system/files/2025-01/259523_safe-working-guidelines-for-electrical-workers_web.pdf
  fetched 2026-12-12 (PDF text read). Tag "WA SWG". Supervision limits: no more than two
  supervised workers if one needs direct supervision, no more than four otherwise (3.6), F460;
  broad supervision visits at least once per day (3.5.3), F461; apprentices may do isolation,
  testing and fault finding on energised equipment only in the final year, assessed competent,
  under direct supervision in close proximity (6.6.1), F462; licensed installers may enter a roof
  space without de-energising after a risk assessment and SWMS, non-electrical workers generally
  may not (6.3), F463; disconnect active, neutral, earth and connect earth, neutral, active (5.2),
  F465.
- Building and Energy WA, New CPR training requirements for licensed electricians (first published
  16 October 2024, updated 2 April 2025):
  https://www.wa.gov.au/government/announcements/new-cpr-training-requirements-licensed-electricians
  fetched 2026-12-12. Tag "WA CPR 2024". Approved CPR course at intervals not exceeding three
  years; restricted licence holders and apprentices on training licences excluded, F464.
- Building and Energy WA, Code of Practice for persons working on or near energised electrical
  installations: https://www.wa.gov.au/media/56554/download fetched 2026-12-12 (re-opened; no new
  fact rests on it).
- SafeWork NSW COP (URL above) re-opened 2026-12-12 to check the new facts do not repeat it; no
  new fact taken from it.
- Left out: WA overhead line danger zone (3 m to 33 kV, 6 m above; an employer duty in the text),
  SWMS kept two years (a record), loss of production not a reason for live work (the compliant
  answer).

## Margin top-up for SPL and TST (2026-12-12, third run)

The deferral's named facts (F451, F453, F454) were already dropped and SAF stood at 27 facts
(needs 22). This run re-confirmed the owner page and added facts to SPL and TST, which sat exactly
at their 60% minimum, so one gate cut would not defer the exam again. No fact in GATE_CUTS.md is
re-added or reworded.

- Energy Safe Victoria, Undertaking the Licensed Electrician's Assessment (URL above), re-fetched
  2026-12-12 (third run): still "Reviewed 18 August 2026", not retired or replaced; LET 2 hours
  15 minutes, 75% to pass; only change notice AS/NZS 3008.1.1:2025 from 1 July 2026.
- Building Commission NSW, Electrical standards, rules and notes (index of 14 advisory notes):
  https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/electrical-standards-rules-and-notes
  fetched 2026-12-12.
- Building Commission NSW advisory note 4/2026, Environmental requirements for battery systems
  (issued 6 October 2026, updated 27 October 2026):
  https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/electrical-standards-rules-and-notes/environmental-requirements-for-battery-systems
  fetched 2026-12-12. Tag "NSW BATT ENV". AS/NZS 5139:2019 cl 4.2.3.1, 5.2.3.1, 6.2.3.1: battery
  systems protected from direct sunlight and vermin; all battery cables mechanically protected by
  at least medium duty conduit or equivalent.
- Building Commission NSW advisory note 1/2026, Changes to the Battery Standard (issued January
  2026, updated March 2026):
  https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/electrical-standards-rules-and-notes/changes-to-battery-standard
  fetched 2026-12-12. Tag "NSW BATT A1". AS/NZS 5139:2019 Amendment 1 (published 19 December 2025,
  mandatory): exempt barrier materials at least 6 mm thick (cl 4.2.4.2, 5.2.4.2); inverters are now
  an associated appliance and may be placed within the restricted location (cl 4.2.2.2, 5.2.2.2);
  overcurrent protection kA rating at least the combined fault current of paralleled systems; a
  physical copy of the SDS provided. The 600 mm and 900 mm opening wording was unclear and left out.
- Energy Safe Victoria, How to ensure you have a compliant PV installation (ESV industry guidance,
  June 2021, still served on the ESV site 2026-12-12):
  https://energysafe.vic.gov.au/sites/default/files/2022-12/ESV_Guidance_Compliant_PV_Installations_Jun2021.pdf
  fetched 2026-12-12 (PDF text read in full). Tag "ESV PV". Appendix 3: resistance of any
  equipotential bonding conductor not more than 0.5 ohm; trailing lead and tester zeroed together
  first; anodised aluminium rails and modules give an insulated surface, so test on a bare cut
  section or a purpose made earthing point. Appendix 4 (ESV's own recommended pre-test, cites
  AS/NZS 5033:2014 Appendix D4, so its figures are named as ESV's in the fact): 1000 V d.c. between
  array positive and negative, not less than 1 megohm. Left out: commissioning sheet to the owner
  (a record) and the polarity test figure (repeats the 0.5 ohm limit).
- Searched and not used: TasNetworks low voltage testing procedure (a distributor's procedure, not
  opened); Queensland Health engineering procedure quoting 1 megohm (not a regulator, not opened).
- 2026-12-12 source-check fixes: COP 5 isolation steps (F013) re-read, rack-out item now asks what is
  done before locking and tagging; NSW ALT 3/2026 re-read, it gives only the hotplate and water heater
  examples (socket and fitting repair cases are ERAC ALT example 3); NSW FLOOD 4/2023 re-read, it says
  plugged-in appliances are removed from outlets (F402 reworded).

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://www.wa.gov.au/media/56469/download

- WA Building and Energy, MEN connection and earth fault loop impedance verification, August 2023, read 2026-12-21. https://www.wa.gov.au/media/56469/download
  AUCAP-TST-002

- UEEEL0039, Assessment Requirements, Release 2, read 2026-12-21. https://training.gov.au/TrainingComponentFiles/UEE/UEEEL0039_AssessmentRequirements_R2.pdf
  AUCAP-TST-007

## Further checks, 2026-12-21

- ERAC, Alterations and RCDs, version 1, 23 March 2022. https://www.erac.gov.au/wp-content/uploads/2022/05/ERAC_AdvisoryNote_RCDsClause2.6.3.2.5.pdf
  AUCAP-ERT-022, AUCAP-ERT-023

- Building Commission NSW, Equipotential bonding showers and bathrooms, advisory note 7/2023. https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/electrical-standards-rules-and-notes/equipotential-bonding-showers-and-bathrooms
  AUCAP-SPL-013, AUCAP-SPL-014, AUCAP-SPL-018

## Official recheck for 2027

- Energy Safe Victoria, Undertaking the Licensed Electrician's Assessment, https://www.energysafe.vic.gov.au/licensing/training-and-assessments/undertaking-licenced-electricians-assessment , and the cover and instruction pages only of the LET sample paper of January 2027, fetched 2027-01-01: 2 hours 15 minutes including reading time, 75%, AS/NZS 3000:2018, 3008.1.1:2025, 3012:2019, 4836:2023. Unchanged. training.gov.au was offline, so UEEEL0039 was not rechecked.
