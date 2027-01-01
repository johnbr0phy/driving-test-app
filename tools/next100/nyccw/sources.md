# New York concealed carry course test (nyccw): sources

Every question in this bank is original, written by Tigertest from the documents below. No
instructor test, sample question, prep-site question or commercial course material was used,
copied or reworded. The self-test questions printed in the California study guide and the review
items in the Army manual were not used. All sources were fetched on 2026-12-03.

## Outline

- **Standards: Minimum Standards for New York State Concealed Carry Firearm Safety Training**
  (Division of Criminal Justice Services and Division of State Police, issued August 23, 2022).
  https://gunsafety.ny.gov/firearm-safety-training-standards (a PDF), fetched 2026-12-03.
  Gave: the 12 classroom topics and the four minimum hour figures (general firearm safety 2,
  safe storage 1, state and federal gun laws 2, marksmanship 1), the written proficiency test
  and its 80% minimum, the live-fire curriculum and assessment, and the five-year record rule
  for instructors. The gunsafety.ny.gov FAQ and resources pages still link this document; no
  newer version is posted. Tags: "Standards II.4", "Standards II.7" and so on name the topic.
- **Penal Law 400.00(19)** (below): the statute behind the course, its topics, the 16 and 2 hour
  minimums and the 80% written test.

The State sets no question weights and each instructor writes the test, so the category split
is this bank's; it is described in `spec.json` `blueprintComment`.

## Format

- **FAQ: Frequently Asked Questions: New Concealed Carry Law** (New York State, issued August
  27, 2022, page as live on the fetch date).
  https://gunsafety.ny.gov/frequently-asked-questions-new-concealed-carry-law, fetched
  2026-12-03. Gave: premises and concealed carry licenses, the new application requirements,
  no need to show a need for self-defense, who must take the course, recertification every 3
  years for concealed carry and 5 for other licenses, renewal in New York City, Nassau, Suffolk
  and Westchester, the sensitive location list and exemptions in plain words, the note that the
  State Police are not enforcing the restricted location rule on private property held open to
  the public, the vehicle storage rule (unloaded, locked, out of sight, no glove box, not
  needed while an adult stays with the vehicle) and the home storage rule.
- **Recert: Pistol Permit Recertification** (New York State).
  https://gunsafety.ny.gov/pistol-permit-recertification, fetched 2026-12-03. Gave:
  recertification is with the State Police, online only, no new license is issued, a suspended
  license cannot be recertified, amendments go to the county licensing authority, and licenses
  from New York City, Nassau, Suffolk and Westchester follow the county's own process.

Question count, time allowed and the 80% mark are used only in `facts`, the landing and FAQs.

## Law

New York statutes were read on the State Senate's site, which publishes the consolidated laws:
https://www.nysenate.gov/legislation/laws/PEN/<section> (fetched 2026-12-03).

- **PL 10.00**: https://www.nysenate.gov/legislation/laws/PEN/10.00 . Physical injury, serious
  physical injury, deadly physical force.
- **PL 35.10, 35.15, 35.20, 35.25** (Article 35, justification):
  https://www.nysenate.gov/legislation/laws/PEN/35.15 and the matching pages. Physical force in
  defense of a person, the initial aggressor and withdrawal, combat by agreement, deadly
  physical force, the duty to retreat and its dwelling exception, the listed crimes, burglary
  of a dwelling or occupied building, arson, criminal trespass, larceny and criminal mischief.
- **PL 140.00**: https://www.nysenate.gov/legislation/laws/PEN/140.00 . "Dwelling" and
  "building".
- **PL 120.14**: https://www.nysenate.gov/legislation/laws/PEN/120.14 . Menacing in the second
  degree by displaying a firearm.
- **PL 265.00**: https://www.nysenate.gov/legislation/laws/PEN/265.00 . Firearm, loaded firearm,
  licensing officer, duly authorized instructor, large capacity ammunition feeding device.
- **PL 265.01-b, 265.03, 265.17**: criminal possession of a firearm, a loaded firearm outside
  the home or business, and buying a gun for a prohibited person.
- **PL 265.01-d**: https://www.nysenate.gov/legislation/laws/PEN/265.01-D . Restricted
  locations: private property, clear and conspicuous signage or express consent, exemptions,
  class E felony.
- **PL 265.01-e**: https://www.nysenate.gov/legislation/laws/PEN/265.01-E . Sensitive
  locations (a) to (t), the knowledge standard, exemptions (a) to (o), class E felony.
- **PL 265.45**: https://www.nysenate.gov/legislation/laws/PEN/265.45 . Safe storage at home
  and in a vehicle, the safe storage depository definition, the glove box rule and the rule
  that local laws may add requirements. The Senate page shows two versions: the current one and
  one that takes effect January 19, 2027. Questions use only what is the same in both.
- **PL 400.00**: https://www.nysenate.gov/legislation/laws/PEN/400.00 . Subdivisions 1
  (eligibility), 2 (types of license), 3 (where to apply), 4-a (appeals), 4-b (processing),
  6 (validity, New York City, transport on a premises license), 8 (carrying and showing the
  license), 9 (amendment and change of residence), 10 (expiration, recertification), 11
  (revocation and surrender), 15 and 17 (penalties), 18 (notice) and 19 (the course).
- **PL 400.10**: https://www.nysenate.gov/legislation/laws/PEN/400.10 . Reporting a lost or
  stolen firearm.
- **GBL 898**: https://www.nysenate.gov/legislation/laws/GBS/898 . Private sales through a
  dealer with a background check, and the immediate family exception.
- **18 U.S.C. 922(g)** (United States Code, via the Government Publishing Office).
  https://www.govinfo.gov/link/uscode/18/922?type=usc&year=mostrecent&link-type=html, fetched
  2026-12-03. The nine federal possession disqualifiers.
- **Chapter 371 of the Laws of 2022** (Senate bill S51001, the Concealed Carry Improvement
  Act as passed). https://legislation.nysenate.gov/pdf/bills/2022/S51001, fetched 2026-12-03.
  Used to confirm which provisions the 2022 act added.
- **Places page: New Concealed Carry Restrictions** (New York State).
  https://gunsafety.ny.gov/new-concealed-carry-restrictions, fetched 2026-12-03. The State's
  own copy of 265.01-e and 265.01-d, the signs owners may post and the enforcement note.

## Safety, storage, marksmanship and the non-legal topics

New York publishes no handgun handbook for the course, so official guidance from other
government bodies stands in for the general topics. Nothing from these is presented as New
York law.

- **NYSafety: Safe Storage and Gun Safety** (New York State).
  https://gunsafety.ny.gov/safe-storage-and-gun-safety, fetched 2026-12-03. Gave: the State's
  handling rules, clearing a firearm, cable lock tips for pistols and revolvers, storing keys
  and ammunition apart, and the three steps for children.
- **FSC: Firearm Safety Certificate Study Guide** (California Department of Justice, Bureau of
  Firearms). https://oag.ca.gov/system/files/media/fsc-study-guide.pdf, fetched 2026-12-03.
  Gave: the basic safety rules and added safety points, how revolvers and semiautomatic
  pistols work and are unloaded, cartridge parts, caliber, dangerous range, malfunctions,
  cleaning and lead, locks and lock boxes, alcohol, drugs and emotional state. Only general
  safety content was used; no California law.
- **Holsters: Use of Restraint Holsters** (Texas Department of Public Safety, License to Carry
  course material). https://www.dps.texas.gov/RSD/LTC/documents/useofrestraintholsters.pdf,
  fetched 2026-12-03. Gave: what a well restrained handgun is, automatic and manual restraints,
  friction fit, matching the holster to the handgun and practising the draw.
- **FM: FM 3-23.35, Combat Training with Pistols, M9 and M11** (Headquarters, Department of the
  Army, June 2003, approved for public release), Chapter 2. Read from the Internet Archive copy
  https://archive.org/download/MManuals/Fm3-23.35CombatTrainingWithPistols.pdf, fetched
  2026-12-03. Gave: grip, isometric tension, sight alignment and sight placement, front sight
  focus, wobble area, breath control, trigger squeeze, flinching, jerking and heeling,
  follow-through, the standing position, ball-and-dummy and calling the shot.
- **CISA: De-escalation Series** (Cybersecurity and Infrastructure Security Agency, March
  2025): Recognize, Assess and De-escalate sheets.
  https://www.cisa.gov/sites/default/files/2025-09/De-escalation_Series_1-Recognize_508_202509.pdf ,
  https://www.cisa.gov/sites/default/files/2025-09/De-escalation_Series_2-Assess_508_202509.pdf ,
  https://www.cisa.gov/sites/default/files/2025-09/De-escalation_Series_3-De-escalate_508_202509.pdf ,
  fetched 2026-12-03. Gave: situational awareness, baseline behavior, early warning signs and
  signs of imminent danger, assessing yourself, purposeful actions, verbal and body language
  techniques and when to leave and get help.
- **Ohio: Ohio's Concealed Carry Laws and License Application** (Ohio Attorney General).
  https://www.ohioattorneygeneral.gov/Files/Publications-Files/Publications-for-Law-Enforcement/Concealed-Carry-Publications/Concealed-Carry-Laws-Manual-(PDF).aspx,
  fetched 2026-12-03. Gave only general practice, not Ohio law: the traffic stop summary (window
  down, hands in plain view on the wheel, answer truthfully, do not touch the handgun or leave
  the vehicle unless told, comply with lawful orders), why an arriving officer cannot tell who
  is the lawful carrier, that a license does not make the holder law enforcement, and the forms
  of dispute resolution (avoidance, discussion, mediation, arbitration).
- **NIAAA: Understanding the Dangers of Alcohol Overdose** (National Institute on Alcohol Abuse
  and Alcoholism).
  https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-dangers-of-alcohol-overdose,
  fetched 2026-12-03. Gave: small rises in blood alcohol reduce coordination and cloud
  judgment, and alcohol with opioids or sedatives intensifies the effects.
- **NIMH: Warning Signs of Suicide** (National Institute of Mental Health, revised 2025).
  https://www.nimh.nih.gov/health/publications/warning-signs-of-suicide, fetched 2026-12-03.
  Gave: the talking, feeling and behavior warning signs and when to get help.
- **988: 988 Suicide and Crisis Lifeline**. https://988lifeline.org/, fetched 2026-12-03. Gave:
  call, text or chat, open 24 hours every day, free and confidential, and help for someone
  worried about another person.
- **MH: Mental Health** (New York State). https://gunsafety.ny.gov/mental-health, fetched
  2026-12-03. Gave: who may seek an extreme risk protection order, what the order does, and the
  Mental Hygiene Law 9.46 report that leads to a license being suspended or revoked.
- **RedFlag: Red Flag Gun Protection Law** (New York State).
  https://www.ny.gov/programs/red-flag-gun-protection-law, fetched 2026-12-03. Gave: what an
  ERPO is, that it is filed in Supreme Court, and to call 911 in an emergency.

## Could not be confirmed

- No New York document sets out police encounter practices in detail; the standards only list
  them. The Ohio Attorney General's summary stands in, and the legal items rest on Penal Law
  400.00(8).
- The New York courts' Criminal Jury Instructions for justification could not be fetched (the
  site refused the request), so use of force questions rest on the statute text alone.
- The CISA files refused a direct download and were read through the fetch tool's saved copies.

## Left out

- Fees, fines and sentences; processing times in practice; county and New York City local
  rules beyond the two the State FAQ names.
- Points still in court or changed by rulings: the social media list in 400.00(1)(o)(iv),
  places of worship, and the restricted location rule on private property open to the public.
- The parts of Penal Law 265.45 that change on January 19, 2027 (which homes the storage rule
  covers, its exceptions and its penalty class).
- Whether the duty to retreat applies to the listed crimes in 35.15(2)(b) and how courts read
  "dwelling" for yards, hallways and shared buildings.
- Assault weapon features, ammunition background checks, semiautomatic rifle licenses and
  dealer rules, which the course standards do not name.
- The live-fire assessment figures, which appear only in `facts` and the landing FAQ.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://cdn.ymaws.com/www.mncounty.org/resource/resmgr/macatfo/2023/De-Escalation-Series-Final.pdf

https://www.ohioattorneygeneral.gov/Files/Publications-Files/Publications-for-Law-Enforcement/Concealed-Carry-Publications/Concealed-Carry-Laws-Manual-%28PDF%29

https://ww3.ca2.uscourts.gov/decisions/OPN/23-7864_opn.pdf

https://www.supremecourt.gov/DocketPDF/20/20-843/164031/20201217110236046_2020-12-17%20NRA%20Corlett%20Appendix%20FINAL.pdf

https://www.supremecourt.gov/opinions/25pdf/24-1234_new_6k47.pdf

https://assembly.state.ny.us/2023budget/2023bills/enacted/A3005c.pdf

https://www.supremecourt.gov/DocketPDF/26/26-374/424541/20260916143943154_26-%20Petition.pdf

https://www.govinfo.gov/content/pkg/USCOURTS-nynd-1_23-cv-00220/pdf/USCOURTS-nynd-1_23-cv-00220-0.pdf

https://www.supremecourt.gov/DocketPDF/18/18-280/108869/20190722151524926_18-280%20Suggestion%20of%20Mootness.pdf

https://www.govinfo.gov/content/pkg/USCOURTS-nyed-1_24-cv-02168/pdf/USCOURTS-nyed-1_24-cv-02168-1.pdf

- CISA, De-Escalation Series for Critical Infrastructure Owners and Operators, read 2026-12-21. https://cdn.ymaws.com/www.mncounty.org/resource/resmgr/macatfo/2023/De-Escalation-Series-Final.pdf
  NYCCW-AWR-001, NYCCW-AWR-003, NYCCW-AWR-007, NYCCW-AWR-013

- Ohio Attorney General, Concealed-Carry Laws, June 2022, read 2026-12-21. https://www.ohioattorneygeneral.gov/Files/Publications-Files/Publications-for-Law-Enforcement/Concealed-Carry-Publications/Concealed-Carry-Laws-Manual-%28PDF%29
  NYCCW-AWR-018, NYCCW-POL-008, NYCCW-POL-004

- U.S. Court of Appeals for the Second Circuit, Brown v. James, 23-7864, May 7, 2026, read 2026-12-21. https://ww3.ca2.uscourts.gov/decisions/OPN/23-7864_opn.pdf
  NYCCW-FRC-001, NYCCW-FRC-004, NYCCW-FRC-008, NYCCW-FRC-011, NYCCW-FRC-027, NYCCW-FRC-029, NYCCW-FRC-030, NYCCW-FRC-035

- New York Penal Law 400.00(2), statutory appendix to petition in U.S. Supreme Court docket 20-843, read 2026-12-21. https://www.supremecourt.gov/DocketPDF/20/20-843/164031/20201217110236046_2020-12-17%20NRA%20Corlett%20Appendix%20FINAL.pdf
  NYCCW-LAW-008

- United States Code, Title 18, read 2026-12-21. https://www.govinfo.gov/link/uscode/18/922?type=usc&year=mostrecent&link-type=html
  NYCCW-LAW-010

- Supreme Court of the United States, United States v. Hemani, No. 24-1234, June 18, 2026, read 2026-12-21. https://www.supremecourt.gov/opinions/25pdf/24-1234_new_6k47.pdf
  NYCCW-LAW-012

- New York State Legislature, enacted A.3005-C, 2023, read 2026-12-21. https://assembly.state.ny.us/2023budget/2023bills/enacted/A3005c.pdf
  NYCCW-PLC-006, NYCCW-PLC-011, NYCCW-PLC-015, NYCCW-PLC-029

- New York Penal Law 265.01-e, statutory appendix to petition in U.S. Supreme Court docket 26-374, read 2026-12-21. https://www.supremecourt.gov/DocketPDF/26/26-374/424541/20260916143943154_26-%20Petition.pdf
  NYCCW-PLC-028

- California DOJ Firearm Safety Certificate Study Guide, 2025, read 2026-12-21. https://oag.ca.gov/system/files/media/fsc-study-guide.pdf
  NYCCW-SAF-013, NYCCW-SUI-012

- 988 Suicide & Crisis Lifeline, read 2026-12-21. https://988lifeline.org/
  NYCCW-SUI-005

- U.S. District Court, Northern District of New York, Skeen v. City of Troy, 1:23-cv-00220, June 29, 2026, read 2026-12-21. https://www.govinfo.gov/content/pkg/USCOURTS-nynd-1_23-cv-00220/pdf/USCOURTS-nynd-1_23-cv-00220-0.pdf
  NYCCW-FRC-035

- New York Laws of 2019, Chapter 104, reproduced in U.S. Supreme Court docket 18-280, Suggestion of Mootness, read 2026-12-21. https://www.supremecourt.gov/DocketPDF/18/18-280/108869/20190722151524926_18-280%20Suggestion%20of%20Mootness.pdf
  NYCCW-LAW-028

- U.S. District Court, Eastern District of New York, Khan v. City of New York, 1:24-cv-02168, April 6, 2026, read 2026-12-21. https://www.govinfo.gov/content/pkg/USCOURTS-nyed-1_24-cv-02168/pdf/USCOURTS-nyed-1_24-cv-02168-1.pdf
  NYCCW-STO-002

- National Institute of Mental Health, Warning Signs of Suicide, read 2026-12-21. https://www.nimh.nih.gov/health/publications/warning-signs-of-suicide
  NYCCW-SUI-003

## Official recheck for 2027

- 2027-01-01: NY Minimum Standards for Firearm Safety Training (2022-08-23) and Penal Law 400.00(19), 265.01-e and 265.45 read. 16 h + 2 h, 80% written, 4 of 5 at 4 yards. No change. 265.45 storage law changes 2027-01-19. https://gunsafety.ny.gov/firearm-safety-training-standards
