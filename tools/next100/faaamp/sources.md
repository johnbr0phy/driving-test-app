# FAA Aviation Mechanic Powerplant (AMP) knowledge test sources

Every question in this bank is original, written by Tigertest from the public FAA standards,
handbook and regulations below. Nothing is copied or reworded from the FAA airman knowledge test
bank (not public), the FAA AMP sample question PDF, any prep company, app or commercial question
bank.

This is the Powerplant written test only. Tigertest already has the Airframe test (`faaama`);
General (AMG) is a separate 60-question test. The three are different papers with different
subject areas, so this is not the same exam under another name.

## Outline (fetched 2026-12-06)
- FAA, Aviation Mechanic General, Airframe, and Powerplant Airman Certification Standards,
  FAA-S-ACS-1 (November 2021, effective September 21, 2022):
  https://www.faa.gov/sites/faa.gov/files/training_testing/testing/acs/amt_acs.pdf
  (fetched 2026-12-06). Area III Powerplant, Subjects A to M, knowledge elements read in full:
  A Reciprocating Engines (K1 to K10, incl. PLANK and SFC, storage and preservation, ground
  operations, diesel), B Turbine Engines (K1 to K11, incl. APUs, adjustment and testing),
  C Engine Inspection (K1 to K8: part 43 and 91 inspections, life-limited parts, ADs, service
  bulletins, records, engine mounts), D Engine Instrument Systems (K1 to K11: fuel flow,
  temperatures, rpm, pressures, annunciators, torquemeters, EPR, EICAS, FADEC, ECAM, range
  markings), E Engine Fire Protection Systems (K1 to K5), F Engine Electrical Systems (K1 to K10:
  generators, alternators, starter generators, regulators, DC and AC generation, wire size,
  paralleling, CSD and IDG, wiring and protection), G Engine Lubrication Systems (K1 to K7),
  H Ignition and Starting Systems (K1 to K9), I Engine Fuel and Fuel Metering Systems (K1 to K16),
  J Reciprocating Engine Induction and Cooling Systems (K1 to K10), K Turbine Engine Air Systems
  (K1 to K8), L Engine Exhaust and Reverser Systems (K1 to K4), M Propellers (K1 to K10).
- FAA, Companion Guide to the Aviation Mechanic General, Airframe, and Powerplant ACS,
  FAA-G-ACS-1 (with Change 1, January 2023):
  https://www.faa.gov/sites/faa.gov/files/Amt_acs_companion_guide.pdf (fetched 2026-12-06).
  Chapter 3 Written Test Blueprints, Powerplant 100-question test (AMP), percentage of test
  questions by knowledge area: Reciprocating Engines 5 to 15%, Turbine Engines 5 to 10%, Engine
  Inspection 5 to 10%, Engine Instrument Systems 5 to 10%, Engine Fire Protection Systems 5 to 10%,
  Engine Electrical Systems 5 to 15%, Engine Lubrication Systems 5 to 10%, Ignition and Starting
  Systems 5 to 10%, Engine Fuel and Fuel Metering Systems 5 to 10%, Reciprocating Engine Induction
  and Cooling Systems 5 to 10%, Turbine Engine Air Systems 5 to 10%, Engine Exhaust and Reverser
  Systems 5 to 10%, Propellers 5 to 10%.
  Per-test counts (spec.json blueprintComment): the midpoint of each range, scaled to 50 by
  largest remainder; ties among the eleven 5 to 10% areas broken by the number of ACS knowledge
  elements in each subject.

## Format (fetched 2026-12-06)
- Companion guide FAA-G-ACS-1, Chapter 3 test table: AMP Aviation Mechanic Technician -
  Powerplant, 100 questions, 2.0 hours, passing score 70. Chapter 2: under 14 CFR 65.17 the minimum
  passing grade for each test is 70 percent; retests under 14 CFR 65.19 need either a 30-day wait
  or a signed statement of additional instruction. Authorization to test comes from an AMTS
  (part 147) document, FAA Form 8610-2 or military (JSAMTCC) certificate. After the written test
  each applicant passes an oral and a practical test.
- Format facts go in spec.json `facts`, `landing` and FAQs only, never in questions.
- The real test uses three answer choices; the practice forms use four options per item.

## Handbook (fetched 2026-12-06)
Aviation Maintenance Technician Handbook - Powerplant, FAA-H-8083-32B (2023), chapter PDFs from
faa.gov, all read on 2026-12-06. Tags in facts.py read "AMTH-P ch<n> <section>".
- Table of contents: https://www.faa.gov/sites/faa.gov/files/02_amtp_toc.pdf
- ch1 Aircraft Engines: https://www.faa.gov/sites/faa.gov/files/03_amtp_ch1.pdf
  Four-stroke cycle, valve overlap, cylinder construction and choke, cylinder numbering,
  crankshafts and dynamic dampers, master and articulated rods, valves and sodium-filled valves,
  valve clearance and hydraulic lifters, compression ratio, indicated, brake and friction
  horsepower, PLANK, specific fuel consumption, Brayton cycle, compressors, combustors, turbines,
  bypass ratio, turboprops, thrust horsepower, propeller efficiency.
- ch2 Engine Fuel & Fuel Metering Systems: https://www.faa.gov/sites/faa.gov/files/04_amtp_ch2.pdf
  Stoichiometric ratio, venturi, carburetor systems, float level, jets, mixture control and
  idle cutoff, carburetor icing types, pressure carburetor installation, RSA injection, flow
  divider, duplex nozzles, drain valves, turbine fuel control trimming.
- ch3 Induction & Exhaust Systems: https://www.faa.gov/sites/faa.gov/files/05_amtp_ch3.pdf
  Carburetor heat and alternate air, superchargers and turbochargers, waste gate, bootstrapping
  and overboost, aftercooler, turbine inlets (diffuser, supersonic, screens, bellmouth), exhaust
  failures and repairs, turbocharged exhaust, augmentor tubes, thrust reversers, noise.
- ch4 Engine Ignition & Electrical Systems: https://www.faa.gov/sites/faa.gov/files/06_amtp_ch4.pdf
  Magneto circuits, condenser, E-gap and internal timing, ignition switch, magneto check, spark
  plug heat range and fouling, turbine capacitor ignition, EICAS, DC generator types, ratings,
  brushes, wire material, voltage drop, circuit protection, electrical load limits.
- ch5 Engine Starting Systems: https://www.faa.gov/sites/faa.gov/files/07_amtp_ch5.pdf
  Starter limits, turbine starting sequence and self-accelerating speed, air turbine starters.
- ch6 Lubrication & Cooling Systems: https://www.faa.gov/sites/faa.gov/files/08_amtp_ch6.pdf
  Oil grades, viscosity index, ashless dispersant and mineral oil, wet and dry sump, scavenge
  pumps, filter bypass, last chance filters, chip detectors, oil analysis, cowling, baffles,
  fins, cowl flaps, turbine engine cooling and insulation blankets.
- ch7 Propellers: https://www.faa.gov/sites/faa.gov/files/09_amtp_ch7.pdf
  Blade angle, forces on a propeller, governor on-speed, underspeed and overspeed, feathering
  and unfeathering, balance, vibration, removal, inspection, ADs and SBs.
- ch8 Engine Removal & Replacement: https://www.faa.gov/sites/faa.gov/files/10_amtp_ch8.pdf
  Dehydrator plugs, hydraulic lock from preservative, shock mounts, exhaust installation,
  spectrometric oil analysis.
- ch9 Engine Fire Protection Systems: https://www.faa.gov/sites/faa.gov/files/11_amtp_ch9.pdf
  Fire zones, thermal switch and thermocouple systems, Fenwal loop, false alarm isolation,
  extinguishing agents, HRD, two-way check valves, discharge indicators, fire switch.
- ch10 Engine Maintenance & Operation: https://www.faa.gov/sites/faa.gov/files/12_amtp_ch10_0.pdf
  Top and major overhaul, service bulletins and ADs, runout check, compression testing,
  detonation, hydraulic lock, backfire and afterfire, engine instruments and range markings,
  turbine starting faults, FOD, turbine blade inspection.

## Regulations (fetched 2026-12-06)
- 14 CFR 91.409, Inspections: https://www.law.cornell.edu/cfr/text/14/91.409
  Annual within the preceding 12 calendar months; 100-hour for carrying persons for hire or
  giving flight instruction for hire in an aircraft the person provides; 10-hour en route
  allowance counted in the next 100 hours.
- 14 CFR 43.15, Additional performance rules for inspections:
  https://www.law.cornell.edu/cfr/text/14/43.15
  Checklist covering Appendix D; engine run before return to service (power output, magnetos,
  fuel and oil pressure, cylinder and oil temperature); turbine engines run per manufacturer.
- 14 CFR Part 43 Appendix D: https://www.law.cornell.edu/cfr/text/14/appendix-D_to_part_43
  Preparation (open panels and cowling, clean), engine and nacelle group, propeller group.
- 14 CFR 65.87, Powerplant rating privileges: https://www.law.cornell.edu/cfr/text/14/65.87
  A powerplant-rated mechanic may perform the part 91 100-hour inspection on a powerplant or
  propeller and approve it for return to service (opening of paragraph (a) read on the page;
  the 100-hour wording confirmed from the same page's search extract).

## Not confirmed, left out
- Exact limits that depend on the engine maker (compression minimums, valve clearances, magneto
  drop figures, gauge marking values): questions use the handbook's rule, never an example
  engine's number.
- Inspection authorization (IA) privileges and the exclusion of major repairs from 65.87: the
  full paragraph text could not be read, so no question rests on them.
- CSD and IDG detail, AC generator paralleling, ECAM and FADEC detail: the powerplant handbook
  chapters read did not cover them in enough depth; left out rather than answered from memory.
- Oil tank expansion space figure: the sentence was split by a figure in the PDF text and could
  not be read whole; left out.
- Fees, PSI booking details and test-center rules: change often; not in questions.

## Added after the fact gate (fetched 2026-12-06)
The faa.gov handbook chapter PDFs returned HTTP 403 to the fetch tool on this pass, so the two
facts added to fill Engine Electrical Systems (F165, F166) come from a US Navy training text:
- US Navy, Aviation Support Equipment Technician training manual, page 6-27, Figure 6-33 "DC
  charging circuit with a vibrating contact regulator" (public US Navy training text, page hosted
  on tpub.com): https://navyaviation.tpub.com/14329/Figure-6-33-Dc-Charging-Circuit-With-A-Vibrating-Contact-Regulator-267.html
  (read 2026-12-06). Reverse current relay prevents the battery discharging through the
  generator when the engine is stopped or slow, and opens when generator output falls below
  battery voltage; voltage regulator coil is many turns of fine wire shunted across the
  generator; current regulator coil is a few turns of heavy wire in series with the output.
  Tags read "USN ASE manual p6-27 <section>".

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

- FAA Aviation Maintenance Technician Handbook, Powerplant, FAA-H-8083-32B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/11_amtp_ch9.pdf
  FAAAMP-FIR-006, FAAAMP-FIR-008

- FAA Aviation Maintenance Technician Handbook, Powerplant, FAA-H-8083-32B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/12_amtp_ch10_0.pdf
  FAAAMP-IST-011, FAAAMP-IST-016, FAAAMP-TRB-010

- FAA Aviation Maintenance Technician Handbook, Powerplant, FAA-H-8083-32B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/08_amtp_ch6.pdf
  FAAAMP-LUB-005

- FAA Aviation Maintenance Technician Handbook, Powerplant, FAA-H-8083-32B, read 2026-12-21. https://www.faa.gov/sites/faa.gov/files/03_amtp_ch1.pdf
  FAAAMP-TAS-011

## Further checks, 2026-12-21

- FAA Aviation Maintenance Technician Handbook, Powerplant, FAA-H-8083-32B. https://www.faa.gov/sites/faa.gov/files/05_amtp_ch3.pdf
  FAAAMP-IND-005
