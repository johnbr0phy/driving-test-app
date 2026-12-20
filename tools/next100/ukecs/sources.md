# ukecs sources: JIB ECS Health, Safety and Environmental (HS&E) assessment

Every question in this bank is original, written by Tigertest from the facts in `facts.py`. No JIB
question-and-answer booklet item, sample question, past paper or commercial prep question was used
or reworded.

Research started: 2026-12-12.

## Outline and format (the owner, JIB)

- JIB, "ECS HS&E Assessment Venues User Guide" (PDF on the JIB ECS public media store),
  https://ecsprodstorkentico.blob.core.windows.net/ecs-public-media/jib.ecs.portals.web/media/root/hse-assessment-venues-user-guide.pdf
  (fetched 2026-12-12; no issue date printed). Gave: online invigilated assessment for
  electrotechnical personnel applying for an ECS card; 45 questions drawn at random from a data
  bank; 30 minutes; pass mark 38 correct out of 45; extra time only in exceptional cases arranged
  beforehand; delegates who fail by more than one or two questions are advised to revise for
  several days before a resit; a revision guide exists; JIB question and answer books must not be
  in view during the test. No topic list. No statement that the assessment is retired.
- SJIB (Scottish Joint Industry Board, which runs ECS in Scotland), "ECS Health, Safety and
  Environmental Assessment" (Circular 2, 2021),
  https://sjib.org.uk/2021/03/ecs-health-safety-and-environmental-assessment/ (fetched 2026-12-12).
  Gave: changes to the assessment from 5 April 2021 (detail only in a Word file, not opened); the
  SJIB site still lists an ECS HSE assessment section (page modified 31 Oct 2024). No retirement.
- ECS (JIB in England, Wales and Northern Ireland; SJIB in Scotland), "Health, Safety and
  Environmental Assessment: Revision Guide", for assessments from 6 May 2024 (no document code
  printed in the text read). Copy hosted by ISCVE (an industry body), read as the owner's document:
  https://iscve.org.uk/wp-content/uploads/2024/10/ECS-HSE-Revision-Guide-24.pdf (fetched 2026-12-12,
  read to section 10.8; the text served ends there, so the end of Electrotechnical and the whole
  Environmental section were not read from this copy). Gave the outline: 1 Introduction,
  2 General health and safety at work (6 questions), 3 Manual handling (4), 4 Reporting accidents
  (3), 5 PPE (4), 6 Health and hygiene (3), 7 Fire and emergency (9; the section also covers first
  aid and work at height items numbered 7.x), 8 Work equipment (4), 9 Special site hazards (3),
  10 Electrotechnical (6), 11 Environmental (count not in the text read). Format in this guide:
  50 multiple-choice questions with four options, pass mark 43 of 50 (this differs from the older
  venues guide's 45 and 38; the newer guide is followed, time not confirmed from the text read).
  The guide is written as numbered revision questions with answers: it is used ONLY as the scope
  list and to confirm which rules the assessment expects; no item is reworded into a question, and
  every fact is checked against HSE or legislation.gov.uk where a primary page was read.
  Rules it confirmed (used in facts, tagged RG): written policy at five or more employees; RIDDOR
  over-seven-day count excludes the day of injury; accident book records kept three years; noise
  action values 80 and 85 dB(A) daily; extinguisher colours (red water, black CO2, blue powder); CO2
  horn gets very cold; ladder 1 out for 4 up (75 degrees), 1 m above the landing point; top
  guard-rail at least 950 mm; reduce mobile tower height before moving (HSE/PASMA, 4 m printed);
  110 V CTE for portable tools, hand lamps and local lighting; SELV hand lamps in confined or damp
  places at most 50 V; transformer 230 V to 110 V, usually yellow; extension reel rating lower
  when partly unreeled; marker tape about 150 mm down over buried services; CAT and genny users
  trained; GS6 for overhead lines and flashover without contact; first step of proving dead is
  checking the detector on a known source or proving unit; fuse of the same type and rating;
  higher-risk building in England 18 m or seven storeys; FAW and EFAW certificates three years.

- SJIB, "ECS HSE Assessment: Assessments FAQs", https://sjib.org.uk/ecs-hse-assessment/assessments-faqs/
  (fetched 2026-12-12, second run). Gave the current topic split, 50 questions in all: General
  Health and Safety 6, Manual Handling Operations 4, Reporting Accidents 3, Personal Protective
  Equipment at Work 4, Health and Hygiene 3, Fire and Emergency 9, Work at Height 5, Work Equipment
  4, Special Site Hazards 3, Electrotechnical 6, Environmental 3. Multiple choice, 30 minutes, 43 of
  50 to pass, certificate valid three years (six months left needed for a card), resit any time.
  The ECS Question and Answer booklet is sold; all questions are published. No retirement or
  replacement stated (retirement check passed). This split is the blueprint for spec.json; it
  matches the counts in the 2024 revision guide and adds Work at Height 5 and Environmental 3.
- ECS034 2021-02 revision guide copy on sparkyfacts.co.uk (returned by search): the text could not
  be extracted, and the host is not reachable for a direct download. Not used.

## Law and HSE guidance: electrical safety (Electrotechnical, Work equipment, Special site hazards)

- HSE, "Electricity - Systems in buildings" (construction safety topics),
  https://www.hse.gov.uk/construction/safetytopics/systems.htm (fetched 2026-12-12). Gave: safe
  isolation procedures must be followed at all times; contractors should not work live if it can be
  avoided, nor make systems live before work is finished; portable tools from a 110 V centre-tapped
  to earth (CTE) supply so the maximum voltage to earth does not exceed 55 V; RCDs detect some but
  not all faults, must be checked daily; 230 V equipment visually checked for damage every shift,
  with weekly visual inspections and monthly combined inspection and testing on site; electrical
  work only by those trained and competent.
- HSE, "Electricity at work: frequently asked questions",
  https://hse.gov.uk/electricity/faq.htm?amp= (fetched 2026-12-12). Gave: injury possible above about
  50 V AC; shock risk higher where damp or lots of metalwork; never absolutely safe to work live;
  lock on each isolation device; conductors proven dead with suitable test equipment before work;
  an RCD rated at no more than 30 mA limits the energy of a shock, RCDs above 30 mA give very
  limited protection; test button pressed regularly.
- HSE, "Electrical test equipment for use on low voltage electrical systems" (GS38, 4th edition
  2015, page updated 2023-09-12), https://www.hse.gov.uk/pubns/books/gs38.htm (fetched 2026-12-12).
  Gave: edition only; work on systems dead wherever possible. The GS38 PDF itself was not opened
  (no search returned it), so probe tip and lead figures are NOT used.
- HSE, "Electricity: overhead power lines" (construction),
  https://www.hse.gov.uk/construction/safetytopics/overhead.htm (fetched 2026-12-12). Gave: lines
  treated as live unless proved otherwise by their owners; flashover without contact; wet or dirty
  wood or plastic can conduct; barriers, goalposts and warning notices where work under lines cannot
  be avoided; passageways as narrow as possible, crossing at right angles; contact can kill at 230 V.
- HSE, "Overhead power lines" (electricity information),
  https://www.hse.gov.uk/electricity/information/overhead.htm (fetched 2026-12-12). Gave: safe
  clearance from the Distribution Network Operator (DNO); if a vehicle touches a line, stay in the
  cab, tell the DNO, try to drive clear; leave only to escape fire, by jumping clear, not climbing
  down; do not disentangle until the owner confirms it is safe; the line may re-energise
  automatically without warning.

## Law and HSE guidance: noise and vibration (Health and hygiene)

- HSE, "Noise: regulations", https://www.hse.gov.uk/noise/regulations.htm (fetched 2026-12-12).
  Gave: Control of Noise at Work Regulations 2005 values as daily or weekly average: lower
  exposure action value 80 dB(A) (assess risk, information and training), upper 85 dB(A) (hearing
  protection and hearing protection zones; health surveillance for those regularly above 85 dB(A)),
  exposure limit value 87 dB(A), which takes account of hearing protection worn.
- HSE, "Noise: employers' responsibilities", https://www.hse.gov.uk/noise/employers.htm (fetched
  2026-12-12). Gave: peak sound pressure 135, 137 and 140 dB(C) for the lower, upper and limit
  values; hearing protection when other methods cannot reduce exposure enough.
- HSE, "Hand-arm vibration at work" (INDG175 rev3, 11/12), https://books.hse.gov.uk/gempdf/indg175.pdf
  (fetched 2026-12-12). Gave: daily EAV 2.5 m/s2 A(8), daily ELV 5 m/s2 A(8); health surveillance at
  or above the EAV; early HAVS symptoms tingling and numbness in the fingers; carpal tunnel
  symptoms; reduce grip force; keep warm and dry; maintain tools to the maker's instructions.
- HSE, "Hand-arm vibration: employers' responsibilities",
  https://www.hse.gov.uk/vibration/hav/responsibilities.htm (fetched 2026-12-12). Gave: above the EAV a
  programme of controls; above the ELV immediate action to bring exposure below it.

## Law and HSE guidance: manual handling

- HSE, "Simple manual handling risk filters", https://www.hse.gov.uk/msd/manual-handling-risk-filters.htm
  (fetched 2026-12-12). Gave: the law sets no specific weight limits and the filters are not safe
  limits; values reduce with arms extended or high or low handling; hands passing through several
  zones use the smallest value; detailed assessment if the torso twists, if lifting is more often
  than one lift every two minutes, or if a team does the task; carrying filter applies up to about
  10 m without resting (20 m if the load can be slid onto the shoulder without lifting first);
  pushing and pulling likely low risk with hands between hip and shoulder height, torso upright and
  no more than about 20 m without a pause; seated handling filter 5 kg men, 3 kg women, two-handed
  in the green zone only. The zone weight diagram is an image and was not read, so zone weights
  are NOT used.
- HSE, "Manual handling at work" (INDG143 rev4, January 2020), https://www.hse.gov.uk/pubns/indg143.htm
  (fetched 2026-12-12). Gave: leaflet edition; duties under the Manual Handling Operations
  Regulations 1992.
- HSE, "Manual handling at work" topic page, https://www.hse.gov.uk/msd/manual-handling/index.htm
  (fetched 2026-12-12). Gave: the employer's order: avoid hazardous manual handling so far as
  reasonably practicable, assess what cannot be avoided, reduce the risk as low as reasonably
  practicable; information on weight and centre of gravity where there is a risk.
- HSE, "Manual handling" publications list, https://www.hse.gov.uk/pubns/manlinde.htm (fetched
  2026-12-12). Gave: definition of manual handling (transporting or supporting a load by hand or
  bodily force); names of INDG143, MAC (INDG383) and RAPP (INDG478). No figures.

## Law and HSE guidance: work at height

- HSE, "Safe use of ladders and stepladders: when and how to use ladders safely",
  https://www.hse.gov.uk/work-at-height/ladders/when-how-to-use-ladders-safely.htm (fetched
  2026-12-12). Gave: more than 30 minutes at a time on a leaning ladder or stepladder suggests
  other equipment; short duration alone does not justify a ladder; level, stable and secured where
  reasonably practicable.
- HSE, "Safe use of ladders: how to check a ladder is safe before use",
  https://www.hse.gov.uk/work-at-height/ladders/how-to-check-ladder-is-safe-before-use.htm (fetched
  2026-12-12). Gave: pre-use check by the user at the start of the working day and after a change
  (dropped, moved from a dirty to a clean area); check the feet themselves touch the ground; a
  defective ladder is not used and the person in charge is told.
- HSE, "Work at height: FAQs", https://www.hse.gov.uk/work-at-height/faqs.htm (fetched 2026-12-12).
  Gave: construction guard-rails at least 950 mm, gap between top and intermediate rail at most
  470 mm; Building Regulations guarding in buildings 1100 mm; climbing out of a MEWP basket not
  normally recommended; mobile towers: platforms at 2 m intervals during assembly and dismantling,
  4 stabilisers of the right size, inspected before first use and after anything affecting
  stability.
- HSE, "Construction: work at height FAQs", https://www.hse.gov.uk/construction/faq-height.htm
  (fetched 2026-12-12). Gave: no minimum height in the Work at Height Regulations; no maximum
  ladder height, rest platforms where a ladder rises 9 m or more; three points of contact are a
  hand and two feet; ladder work measured in minutes rather than hours; scaffold inspected before
  first use, every 7 days and after adverse weather or alteration; harness pre-use check at the
  start of each shift, detailed inspection at least every 6 months (every 3 months if used
  frequently); winds over 23 mph (Force 5) affect balance on roofs; tower erectors trained under
  PASMA or a maker's scheme; fragile roofs: work from below or from a MEWP where possible.
- HSE, "Scaffolds" (construction), https://www.hse.gov.uk/construction/safetytopics/scaffoldinginfo.htm
  (fetched 2026-12-12). Gave: inspection after installation before first use, at intervals of no
  more than 7 days and after events such as high winds, by a competent person, report noting
  defects and actions; scaffolds designed, erected, altered and dismantled only by competent
  people; platforms usually at least 600 mm wide; general purpose loading 2 kN/m2 unless stated.

## Law and HSE guidance: reporting accidents (RIDDOR 2013)

- HSE, "RIDDOR: when do I need to report an incident?", https://www.hse.gov.uk/riddor/when-do-i-report.htm
  (fetched 2026-12-12). Gave: deaths, specified injuries, non-workers taken to hospital and
  dangerous occurrences notified without delay, report received within 10 days; over-seven-day
  incapacitation within 15 days; occupational disease as soon as a diagnosis is received.
- HSE, "Specified, reportable injuries to workers", https://www.hse.gov.uk/riddor/specified-injuries.htm
  (fetched 2026-12-12). Gave: fractures except fingers, thumbs and toes, confirmed by a doctor;
  amputations; likely permanent loss or reduction of sight; crush injuries to head or torso; burns
  over 10% of the body or damaging eyes, airways or vital organs; scalping needing hospital
  treatment; loss of consciousness from head injury or asphyxia; enclosed-space injuries needing
  resuscitation or admission for more than 24 hours.
- HSE, "Types of reportable incidents", https://www.hse.gov.uk/riddor/types-of-reportable-incidents.htm
  (fetched 2026-12-12). Gave: over-7-day period excludes the day of the accident but includes
  weekends and rest days. More than 3 days requires a record. More than 7 days or a specified
  injury requires a report. Report injuries to members of the public taken directly from
  the scene to hospital for treatment. Listed diseases include carpal tunnel syndrome, hand or
  forearm cramp, occupational dermatitis, HAVS, occupational asthma, tendonitis or tenosynovitis
  and occupational cancers such as mesothelioma from asbestos.
- HSE, "Examples of reportable incidents", https://www.hse.gov.uk/riddor/examples-reportable-incidents.htm
  (fetched 2026-12-12). Gave: an electrical short circuit or overload causing fire or explosion that
  stops plant for more than 24 hours or could cause death is a dangerous occurrence; struck live
  cable reportable if repair takes over 24 hours or a person struck a lethal cable with a
  conducting object; 110 V centre-tapped temporary supply strike not reportable; telecoms cables
  normally below 50 V ac or 125 V dc; scaffold collapse reportable only if over 5 m high; all
  falsework failures reportable; failures of lifting accessories such as slings not reportable; on
  a construction site the person in control (usually the principal contractor) reports injuries to
  self-employed subcontractors.

## Law and HSE guidance: fire and first aid (Fire and emergency)

- HSE, "General fire safety" (construction), https://www.hse.gov.uk/construction/safetytopics/generalfire.htm
  (fetched 2026-12-12). Gave: Regulatory Reform (Fire Safety) Order 2005 applies; the responsible
  person is usually the main or principal contractor in control of the site; five-step fire risk
  assessment; escape routes kept available and unobstructed, well-separated alternatives where
  possible, permanent fire separation and fire doors installed as soon as possible, lighting for
  enclosed routes, the pavement may serve as the assembly point on a small site; alarm must be
  distinctive and audible above other noise (mains alarm tested regularly, klaxon, air horn or
  whistle); extinguishers at identified fire points; water for wood, paper and cloth, dry powder or
  foam for flammable liquids, carbon dioxide for electrical; nominated people trained to use them.
- HSE, "Construction: fire FAQs", https://www.hse.gov.uk/construction/faq-fire.htm (fetched
  2026-12-12). Gave: extinguishers at identifiable fire points at each storey exit, serviced and
  maintained; hot work needs extinguishers; fire risk assessment by the responsible person.
- HSE, "Construction: first aid FAQs", https://www.hse.gov.uk/construction/faq-firstaid.htm (fetched
  2026-12-12). Gave: construction (higher hazard) provision: fewer than 5 employees at least one
  appointed person; 5 to 50 at least one first-aider trained in EFAW or FAW depending on likely
  injuries; more than 50 at least one FAW first-aider for every 50 employed or part of 50; an
  appointed person needs no first-aid training, looks after equipment, calls the emergency
  services, and may cover an unexpected absence of a first-aider but not annual leave.
- HSE, "First aid: what employers need to do", https://www.hse.gov.uk/firstaid/what-employers-need-to-do.htm
  (fetched 2026-12-12). Gave: minimum provision is a stocked kit, an appointed person and
  information for employees; kits checked often and restocked after use.
- Not opened: HSG168 Fire safety in construction, L74 first aid guidance (no search returned them).
  Extinguisher body colours, CO2 horn cold, fire-stopping, intumescent seals, the higher-risk building
  height and the three-year FAW/EFAW certificate rest on the ECS revision guide (tag RG) only.

## Law and HSE guidance: PPE (Personal Protective Equipment at Work), second run

- HSE, "Extended scope of the Personal Protective Equipment at Work Regulations",
  https://hse.gov.uk/ppe/ppe-regulations-2022.htm (fetched 2026-12-12). Gave: since 6 April 2022 the
  employer's and employee's PPE duties extend to limb (b) workers (casual relationship); the change
  does not apply to the self-employed; PPE provided free of charge, workers cannot be charged; the
  employer maintains, stores and replaces PPE it provides; the worker uses PPE as trained and
  instructed and returns it to the storage area; loss or defect reported to the employer.
- HSE, "PPE overview", https://hse.gov.uk/ppe/overview.htm (page updated 2026-02-04; fetched
  2026-12-12). Gave: PPE for risks remaining after engineering controls and safe systems of work;
  assessed before use, maintained and stored; PPE supplied must comply with product supply law.
- HSE, "Personal protective equipment at work" (L25, 4th edition, March 2022),
  https://www.hse.gov.uk/PUBNS/books/l25.htm (fetched 2026-12-12). Gave: edition and the 2022
  amendment summary only (PDF not opened: not returned by a search).
- HSE, "Fit testing basics", https://www.hse.gov.uk/respiratory-protective-equipment/fit-testing-basics.htm
  (fetched 2026-12-12). Gave: tight-fitting facepieces must be fit tested, each facepiece type
  separately, by a competent person, best at initial selection; stubble and beards make a good
  seal impossible; a worker who keeps a beard (for example for religion) uses RPE that does not
  rely on a tight face fit.
- HSE, "Respiratory protective equipment at work" (HSG53, 4th edition 2013),
  https://books.hse.gov.uk/gempdf/hsg53.pdf (fetched 2026-12-12). Gave: assigned protection factors
  FFP1 4, FFP2 10, FFP3 20 (half mask with P3 filter 20); filter colours white = particles, brown =
  organic gases and vapours, grey = inorganic, yellow = acid gases, green = ammonia; RPE is the
  last line of protection; check RPE every time; fit check by breathing in and holding for ten
  seconds, not used if no good seal; masks marked NR are discarded after a single shift (8 hours).

## Law and HSE guidance: asbestos (Special site hazards, Health and hygiene), second run

- HSE, "A worker's guide to asbestos safety", https://www.hse.gov.uk/ASBESTOS/workers.htm (fetched
  2026-12-12). Gave: check whether the building was built or refurbished before 2000; stop work
  at once if asbestos is suspected or disturbed and check with the employer or building owner; ask
  for the asbestos register or survey; a refurbishment survey before work that breaks into the
  fabric; awareness training does not allow work on asbestos; licensed work (loose fill, sprayed
  coating, pipe lagging, most insulating board, large debris) only by an HSE-licensed contractor;
  if in doubt assume licensed and stop; face fit test for the model and size; disposable overalls
  never reused; never sweep, use a Type H vacuum or wet rags; waste double-bagged.
  Re-read 2026-12-13 (page updated 2021-03-01): "These diseases typically take decades to develop
  and cannot be cured."
- HSE, "Asbestos - FAQs", https://www.hse.gov.uk/asbestos/faq.htm (fetched 2026-12-12). Gave:
  asbestos cement is non-licensed work with suitable training; NNLW notified before work starts
  with no minimum notice period; NNLW medical is a chest examination and lung function test;
  health records kept 40 years; control limit 0.1 fibres per cm3; waste double wrapped, red inner
  bag inside a clear outer bag, labelled; awareness refresher not a full course every year.
  The "around 5000 deaths a year" figure is a statistic and is NOT used.

## Law and guidance: environmental (waste), second run

- GOV.UK, "Hazardous waste: producers and holders" (England),
  https://www.gov.uk/dispose-hazardous-waste/producers-and-holders (fetched 2026-12-12). Gave:
  classify waste; separate and store hazardous waste safely; use only registered carriers and
  permitted sites; consignment note: keep one copy, give two copies to the carrier; keep records
  3 years at the premises that produced or stored the waste.
- NetRegs (UK environmental regulators' guidance for business), "Waste duty of care" guidance
  note, https://netregs.org.uk/media/lwklri41/waste-duty-of-care.pdf (fetched 2026-12-12; no date
  printed). Gave: waste transfer notes completed by the person handing over and the person
  receiving, copies kept at least 2 years; consignment notes for every movement of hazardous
  (special in Scotland) waste, kept 3 years; check the collector holds the regulator's
  authorisation before waste leaves site; mixing hazardous with other waste makes the whole
  container hazardous; store waste in suitable covered skips or containers.
- GOV.UK (Environment Agency), "Waste electrical and electronic equipment (WEEE): how to classify",
  https://www.gov.uk/guidance/waste-electrical-and-electronic-equipment-weee-how-to-classify
  (fetched 2026-12-12). Gave: linear fluorescent tubes hazardous; compact fluorescent and other gas
  discharge lamps hazardous and POPs; halogen and incandescent lamps without hazardous substances
  non-hazardous; lead acid, nickel-cadmium and mercury batteries hazardous; alkaline and lithium or
  lithium-ion batteries non-hazardous (classification, not fire risk); fridges and air
  conditioning units with ozone-depleting substances hazardous; if unsure, treat WEEE as hazardous
  and POPs. Waste codes themselves are NOT used (document numbers).
- GOV.UK (Environment Agency), "Construction and demolition waste: how to classify",
  https://www.gov.uk/guidance/construction-and-demolition-waste-how-to-classify (fetched
  2026-12-12). Gave: cable containing oil, coal tar or other hazardous substances is hazardous;
  other electrical cable needs an assessment to be classed non-hazardous; asbestos insulation and
  other asbestos-containing materials hazardous; any fragment of asbestos-containing material in
  soil makes it mixed hazardous waste; gypsum listed separately; waste classified before
  collection; ask a specialist waste contractor if unsure.

## Law and HSE guidance: confined spaces (Special site hazards), second run

- HSE, "Confined spaces" leaflet landing page (INDG258 rev1, 2013), https://hse.gov.uk/pubns/indg258.htm
  (fetched 2026-12-12). Gave: edition only.
- HSE, "Confined spaces: introduction", https://www.hse.gov.uk/confinedspace/introduction.htm
  (fetched 2026-12-12). Gave: definition (enclosed or largely enclosed with a reasonably foreseeable
  specified risk of fire, explosion, loss of consciousness, asphyxiation or drowning); avoid entry
  wherever possible; breathing apparatus or ventilation before entering where oxygen is low; it is
  not enough to rely on the emergency services; do not assume a space is safe because it was safe
  before. The one incident story (crane compartment) is NOT used.
- HSE, "Safe work in confined spaces" (L101 ACOP, 3rd edition 2014), https://books.hse.gov.uk/gempdf/l101.pdf
  (fetched 2026-12-12, first 100000 characters). Gave: no entry unless the work cannot reasonably
  be done without entering; safe system of work with precautions in place before work starts;
  rescue arrangements in place before anyone enters, not relying on the public emergency services;
  rescuers must not enter without making sure they will not also be affected; normal air 20.9%
  oxygen, below 16% can cause unconsciousness and death; never add oxygen to sweeten the air
  (enrichment raises flammability); never use petrol-engined equipment in a confined space;
  ducts, culverts, manholes, shafts and trenches as examples; ceiling voids and lofts are confined
  spaces only if they meet both parts of the definition; communications inside, inside to outside
  and to summon help.

## Law and HSE guidance: work equipment (PUWER), second run

- HSE, "Providing and using work equipment safely" (INDG291 rev1, 03/13),
  https://www.hse.gov.uk/PUBNS/indg291.pdf (fetched 2026-12-12). Gave: work equipment includes
  hand tools, ladders and equipment employees bring from home; check equipment is complete, with
  safeguards fitted and free from defects; guarding order: fixed guards whenever practicable, then
  interlocks, trip devices or automatic guards, then jigs, holders and push sticks, then
  information, training and supervision; emergency stops within easy reach where necessary;
  switch off, isolate or lock off before clearing blockages, cleaning or adjusting; lock off if
  power could be switched back on; release stored energy, support parts that could fall, let hot
  parts cool before maintenance; danger signs or tags removed only by an authorised person
  satisfied the machine is safe; inspection records kept until the next inspection; LOLER
  intervals NOT given there and not used.
- HSE, "Are you a user of work equipment", https://hse.gov.uk/work-equipment-machinery/user.htm
  (fetched 2026-12-12). Gave: must not use or permit the use of unsafe work equipment; follow the
  maker's recommendations; unsafe new equipment taken out of use until remedied and the
  manufacturer or supplier contacted. Written for the employer as user; mostly common sense, used
  only as background.

## Law and HSE guidance: general health and safety, second run

- The Health and Safety (Safety Signs and Signals) Regulations 1996, Schedule 1 (legislation.gov.uk,
  as made), https://www.legislation.gov.uk/uksi/1996/341/schedules/made/data.pdf (fetched
  2026-12-12). Gave: colour meanings (red prohibition, danger alarm, fire-fighting equipment, stop,
  shutdown, emergency cut-out, evacuate; yellow or amber warning; blue mandatory, specific action,
  wear PPE; green emergency escape, first aid, no danger, return to normal); sign features:
  prohibition round, black pictogram on white with red edging and diagonal; warning triangular,
  black pictogram on yellow with black edging; mandatory round, white pictogram on blue; escape and
  first aid rectangular or square, white on green; fire-fighting equipment rectangular or square,
  white on red; acoustic signals well above ambient noise, evacuation signal continuous, two
  acoustic signals not used at once; a signaller must see all manoeuvres without being endangered,
  or extra signallers are used. Minimum colour area percentages are NOT used (maker detail).
- HSE Enforcement Guide, "Types of notice",
  https://hse.gov.uk/enforce/enforcementguide/notices/notices-types.htm (fetched 2026-12-12).
  Gave: an improvement notice gives not less than 21 days to comply and is suspended by an appeal
  until heard or withdrawn; a prohibition notice needs a risk of serious personal injury, not a
  contravention, can take effect immediately or be deferred, and is not suspended by an appeal
  unless the employment tribunal directs; appeals go to the employment tribunal.
- Not found within the search cap: HSWA 1974 sections 7 to 9 and the Management Regulations on
  legislation.gov.uk (no search spent on them). The five-employee written policy rule rests on the
  ECS revision guide (tag RG). COSHH and safety signs for hazardous substances (GHS pictograms) were
  not researched and are left out.

## Second run notes (2026-12-12)

- Searches this run: 10 (owner page check, PPE, RPE, asbestos, waste duty of care, WEEE
  classification, confined spaces, PUWER, safety signs, enforcement notices). The web fetch
  hourly limit was hit once; work resumed after the hour.
- Not confirmed and left out: GS38 probe and lead figures; LOLER examination intervals; manual
  handling zone weights (image only); extinguisher foam colour; fire-stopping and intumescent seal
  rules; marker tape depth (the revision guide wording read in the first run was ambiguous);
  the ECS revision guide section 11 (Environmental) text, so environmental facts rest on
  Environment Agency, GOV.UK and NetRegs pages.

## Fact gate fix (2026-12-12)

The fact gate cut 62 facts (common-sense sign and colour facts, and duties or figures that belong
to the employer, planner, installer or regulator). They are removed from facts.py and TOPICS.
'waste paperwork' is merged into 'hazardous waste' in topics.json (Environmental still meets its
count). New facts were added only where a segment fell below its count, or a topic could not reach
its minimum. Searches this fix: 10. Pages read, all fetched 2026-12-12:

- HSE, "Hazard pictograms (symbols)" (GB CLP),
  https://www.hse.gov.uk/chemical-classification/labelling-packaging/hazard-symbols-hazard-pictograms.htm
  (page updated 2026-10-14). Gave: diamond with a red border and white background; oxidising =
  flame over circle; gas under pressure = gas cylinder; health hazard or hazardous to the ozone
  layer = exclamation mark; serious health hazard = health hazard symbol. Facts F021, F023 (F020,
  F022 cut in the last gate round).
- HSE, "Health and safety law: what you need to know" leaflet, https://www.hse.gov.uk/PUBNS/lawleaflet.pdf
  (web version, 12/14). Gave the worker's duties in general terms only (follow training, take
  reasonable care, co-operate, tell someone about serious risk). Common sense; no fact taken.
- HSE, "What breaks am I entitled to under the working time regulations?",
  https://www.hse.gov.uk/contact/faqs/workingtime.htm (updated 2022-08-10). Gave: uninterrupted
  20-minute break when daily working time is more than six hours, not at the start or end of the
  day; 11 consecutive hours rest in each 24 hours; adult one day off a week, averaged over 2 weeks;
  young worker 30-minute break when working more than four and a half hours at a time, 12
  uninterrupted hours rest in each 24 hours, 2 days off a week not averaged. Facts F026 to F031.
- HSE, "Pregnant workers and new mothers: your health and safety", https://www.hse.gov.uk/mothers/worker/
  (no date shown). Gave: tell the employer in writing when pregnant, given birth in the last 6
  months or breastfeeding; the employer adjusts conditions only once told; where the risk cannot
  be controlled and conditions or hours cannot be adjusted, suitable alternative work on the same
  terms including pay, otherwise suspension on full pay. Facts F024, F025.
- HSE, "Good handling technique", https://hse.gov.uk/msd/manual-handling/good-handling-technique.htm
  (updated 2025-04-02). Gave: slight bending of back, hips and knees at the start of the lift is
  preferable to fully flexing the back (stooping) or fully flexing hips and knees (deep squatting);
  load close to the waist, heaviest side next to the body; put down, then adjust. Fact F113.
- HSE, "Hearing protection", https://hse.gov.uk/noise/hearingprotection.htm (updated 2026-01-13).
  Gave: worn at all times in a noisy environment; removing it for only a few minutes considerably
  lowers the protection; protectors that reduce the level at the ear below 70 dB avoided. Fact F317.
- HSE, "Process fire risks" (construction), https://hse.gov.uk/construction/safetytopics/processfire.htm.
  Gave general hot work and LPG precautions only; no figures; no fact taken.
- HSE, "Safety in gas welding, cutting and similar processes" (INDG297 rev1, published 05/12, the
  current HSE edition served), https://www.hse.gov.uk/PUBNS/indg297.pdf. Gave: fire watch normally
  kept for 30 minutes after hot work finishes; acetylene cylinder hot or vibrating: evacuate at once
  and call the fire service; leak-test with a proprietary solution, never soapy water or grease or
  oil on oxygen systems, never a naked flame; leaking hoses not repaired but may be shortened;
  flashback arresters on both oxygen and fuel gas hoses near the regulators; never use oxygen to
  blow dust off clothing. Facts F529 to F533 (the 30-minute figure is named to INDG297 because
  other texts give other fire watch times).
- Avon Fire and Rescue Service (gov.uk), "Fire extinguishers",
  https://avonfire.gov.uk/safety/businesses/fire-safety-guidance/fire-extinguishers (updated
  2024-02-29). Gave: water red, Class A solids; CO2 black, electrical and Class B; dry powder blue,
  Classes A, B and C; foam cream, Classes A and B, not recommended on electrical fires; wet chemical
  yellow, Class F cooking oil or fat fires only. Facts F534, F535.
- Resuscitation Council UK, "2025 Adult Basic Life Support Guidelines",
  https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines
  (published 2025-10-27). Gave: depth at least 5 cm, not more than 6 cm; rate 100 to 120 a minute;
  trained rescuers alternate 30 compressions with 2 rescue breaths, others give continuous
  compressions; heel of one hand on the lower half of the sternum, other hand on top; AED as soon
  as available. Facts F536 to F539.
- HSE, "GS6 Avoiding danger from overhead power lines" landing page, https://www.hse.gov.uk/PUBNS/gs6.htm
  (4th edition 2013, page updated 2021-11-09): summary only, no figures. The GS6 PDF copy returned
  by search (a council planning file) did not open; GS6 distances are NOT used.
- HSE, "Electricity: overhead power lines" (construction), https://hse.gov.uk/Construction/safetytopics/overhead.htm
  (2024-10-30). Gave, beyond the first run: overhead power lines on wooden poles can be mistaken for
  telephone wires; equipment or tools that could reach beyond the safe clearance are not taken under
  the line. Facts F819, F820.

## Last gate round and top-up (2026-12-12)

Cut by the last gate round and removed from facts.py and TOPICS, nothing added for them: F020, F022
(CLP pictograms), F024, F025 (pregnant workers), F026 to F031 (working time: out of scope), F317
(hearing protection), F529 to F533 (gas welding, INDG297), F539 (hand position for compressions),
F819, F820 (overhead lines). The working time, pregnant worker and INDG297 sources above are no
longer used by any fact.

Top-up: GEN, PPE, FIR and ELE were short, and the topic 'site fire safety' had no fact. Added only
what check_facts needed plus two spare facts per short category or topic. Searches this round: 8.
Pages read, all fetched 2026-12-12:

- Health and Safety at Work etc. Act 1974, section 7 (legislation.gov.uk, latest revised),
  https://www.legislation.gov.uk/ukpga/1974/37/section/7. Gave: every employee's duty of
  reasonable care for themselves and other persons who may be affected by their acts or omissions;
  duty to co-operate. Fact F040.
- Health and Safety at Work etc. Act 1974, section 8, https://www.legislation.gov.uk/ukpga/1974/37/section/8.
  Gave: no person shall intentionally or recklessly interfere with or misuse anything provided in
  the interests of health, safety or welfare. Facts F041, F042.
- Health and Safety at Work etc. Act 1974, section 20 (powers of inspectors),
  https://legislation.gov.uk/ukpga/1974/37/section/20/data.html. Gave: entry at any reasonable time,
  or at any time where a situation is or may be dangerous; direction that premises be left
  undisturbed for as long as reasonably necessary; power to require any person able to give
  relevant information to answer. Facts F044 to F046.
- HSE Enforcement Guide, "Types of notice" (already listed above): prohibition notice not
  suspended by appeal unless the tribunal directs. Fact F043.
- The Health and Safety (Safety Signs and Signals) Regulations 1996, Schedule 1 (already listed
  above): prohibition, escape and first-aid, and fire-fighting equipment sign shapes and colours;
  red for stop, shutdown and emergency cut-out devices; two acoustic signals not used at once.
  Facts F050 to F054.
- HSE, "Using personal protective equipment (PPE) to control risks at work" (product safety and
  supply), https://www.hse.gov.uk/ppe/product-safety-and-supply.htm (page updated 2026-02-04).
  Gave: most new PPE placed on the GB market must be UKCA or CE marked, with a declaration of
  conformity and instructions in English. Fact F318.
- HSE, HSG53 (already listed above), appendix 4 and table 3: repeat fit test after weight loss or
  gain, substantial dental work or facial changes in the seal area; clean shaven when fit tested;
  spectacles with side arms break the seal of a full face mask; CE marking does not make RPE
  automatically suitable. Facts F319, F320.
- HSE, "Fit testing basics" (page updated 2025-04-08): nothing new beyond the first run.
- HSE, "Guidance on RPE fit testing" landing page, https://hse.gov.uk/pubns/indg479.htm (INDG479
  rev2, September 2026): scope only; the PDF was not returned by a search and was not opened.
- HSE, "Construction: fire FAQs" (already listed above; date 2026-03-11 shown). Gave: the main
  purpose of an extinguisher on site is to aid escape; no one sleeps in a building under
  construction or refurbishment, as the rescue services would not assume occupancy or search;
  on small low-risk sites the alarm may be raised by shouting, fixed call points and sounders on
  high-risk or larger sites; extinguishers at identifiable fire points at each storey exit (siting,
  not used). Facts F540, F541, F543.
- HSE, "General fire safety" (construction, already listed above; date 2026-06-29 shown). Gave: on
  a small site the pavement outside may be adequate as the assembly point. Fact F542.
- HSE, "About dangerous substances", https://hse.gov.uk/fireandexplosion/about.htm (page updated
  2025-05-23). Gave: a cloud of combustible dust can explode violently with a source of ignition;
  flammable liquids have a flashpoint of 60 C or below (not used); a cylinder's uncontrolled
  release can ignite or make it a missile (not used). Fact F544.
- HSE, "Process fire risks" (construction), https://www.hse.gov.uk/Construction/safetytopics/processfire.htm
  (date 2026-06-29 shown). Gave: bonfires should not normally be allowed on site; hot work needs
  the area cleared of combustibles and a careful watch (no figure). Fact F545.
- Avon Fire and Rescue Service, "Fire extinguishers" (already listed above): water for Class A
  solids only; dry powder for Classes A, B and C. Facts F546, F547 (read in the fix run, not
  fetched again this round).
- HSE, "Electricity: overhead power lines" (construction, updated 2024-10-30) and "Overhead power
  lines" (electricity information, updated 2025-04-16), both already listed above. Gave, beyond
  earlier runs: lines assumed live unless proved otherwise by their owners; passageway under lines
  safest crossing at right angles; plant access and operation directly supervised by a suitable
  appointed person; contact can be lethal at voltages as low as 230 V. Neither page gives a
  clearance distance or goalpost height. Facts F821 to F824.
- GS6 (HSE, 4th edition): the only PDF copy returned by search (a council planning file) failed to
  load again. GS6 barrier distances and goalpost heights are NOT used.

## Source check fixes (2026-12-13)

Searches this run: 2. Pages read, all fetched 2026-12-13:

- The Reporting of Injuries, Diseases and Dangerous Occurrences Regulations 2013, Schedule 2,
  Part 1 (legislation.gov.uk), https://legislation.gov.uk/uksi/2013/1471/schedule/2/part/1.
  Gave: paragraph 18, the complete or partial collapse (including falling, buckling or overturning)
  of a substantial part of any scaffold more than 5 metres in height; any supporting part of any
  slung or suspended scaffold which causes a working platform to fall (whether or not in use); or
  any part of any scaffold where there would be a significant risk of drowning to a person falling
  from it. The "only if over 5 m" in the HSE examples page entry above is the general case only.
  Fact F212 corrected.
- HSE, "Dangerous occurrences", https://hse.gov.uk/riddor/dangerous-occurences.htm. Gave the same
  three scaffold cases as Schedule 2 paragraph 18, height measured from the base. Fact F212.
- HSE, "A worker's guide to asbestos safety" (re-read, see the entry above): diseases typically take
  decades to develop and cannot be cured.
- Not re-read, corrected from the source check: RIDDOR burns wording is a burn (including scalding)
  covering more than 10% of the body, or causing significant damage to the eyes, respiratory system
  or other vital organs (fact F207). RCD checks: the HSE construction page says only "checked
  daily"; the HSE electricity FAQ says the test button is pressed regularly (fact F712 now keeps
  the two apart). The HSE enforcement guide entry above already gives that a prohibition notice can
  take effect immediately or be deferred (fact F015 corrected). The HSE ladders page gives 30
  minutes as a guide, not a limit (WAH-006 wording).

Primary passages for the revised questions were checked on 2026-12-20.
- HSE, Dangerous occurrences, paragraph 18, collapse of scaffolding (accessed 2026-12-20). https://www.hse.gov.uk/riddor/dangerous-occurences.htm
- HSE, Notice type, prohibition notices (accessed 2026-12-20). https://www.hse.gov.uk/foi/internalops/og/ogprocedures/notices/noticetype.htm
- HSE, Hand-arm vibration, a guide for employees (accessed 2026-12-20). https://www.hse.gov.uk/pubns/indg296.pdf