# UK CAA PPL Navigation (060)

All questions are original. The bank uses the UK Part-FCL PPL(A) and PPL(H) learning objectives. No official examples, past papers, commercial questions or questions from other banks were used. Calculations use invented routes and readings. These are ground study exercises. They do not provide current operational information.

## CAA scope and format

- [CAA, GA Theoretical Knowledge e-Exams](https://www.caa.co.uk/general-aviation/pilot-training-organisations/ga-theoretical-knowledge-e-exams/), fetched 2026-12-30. The Part-FCL list identifies 060 Navigation for both PPL categories, links CAP2090E and specifies the chart when a paper chart is required. It lists the NPPL bridging and balloon syllabuses separately.
- [CAA, CAP2090E publication register](https://www.caa.co.uk/data-and-publications/publications/documents/content/cap2090e/), fetched 2026-12-30. Current version 1, dated 8 January 2021. There is no separate commencement date.
- [NATS, UK chart publication schedule](https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/Chart-Schedule/), fetched 2026-12-30. Southern England and Wales, sheet 2171CD, edition 52 effective 19 March 2026. Edition 53 is planned for 18 March 2027.
- [CAA, CAP2090E, Navigation Aeroplane and Helicopter](https://www.caa.co.uk/publication/download/18292), fetched 2026-12-30. Pages 1 to 3, version 1. The PDF footer says January 2020. The active register and directory both lead to this version. Both PPL columns mark the same objectives.
- [CAA, Private pilot licence for aeroplanes](https://www.caa.co.uk/general-aviation/pilot-licences/aeroplanes/private-pilot-licence-for-aeroplanes/), fetched 2026-12-30. Common subjects and the full theory route. Credits and the bridging route depend on prior qualifications.
- [CAA, Private pilot licence for helicopters](https://www.caa.co.uk/general-aviation/pilot-licences/helicopters/private-pilot-licence-for-helicopters/), fetched 2026-12-30. Helicopter PPL subjects and portal access.
- [CAA, Licensing and training simplification](https://www.caa.co.uk/general-aviation/pilot-licences/licensing-policy-programmes/licensing-training-simplification/), fetched 2026-12-30. Checked amendments and proposals against the subsequent enacted text and its commencement provisions.
- [CAA, UK Aircrew Regulation index](https://www.caa.co.uk/uk-regulations/aviation-safety/basic-regulation-the-implementing-rules-and-uk-caa-amc-gm-cs/aircrew/), fetched 2026-12-30. The register lists 21 September 2026 for the regulation and 21 July 2026 for supporting material. Checked the later made instrument separately.
- [CAA, News](https://www.caa.co.uk/newsroom/news/), fetched 2026-12-30. Checked announcements for replacements and exam changes.
- [CAA, public page and publications index](https://www.caa.co.uk/sitemap.xml), fetched 2026-12-30. Searched for CAP2090E, PPL, 060, e-Exams, 2027, amendments, new syllabuses, replacements, Standards Document 11 and CAP 413 supplements. No replacement 060 syllabus found.
- [CAA, CAP1903A candidate guide register](https://www.caa.co.uk/data-and-publications/publications/documents/content/cap1903a/), fetched 2026-12-30. Current version 3 dated 20 January 2023.
- [CAA, GA e-Exams Candidate Tasman Guide](https://www.caa.co.uk/publication/download/17763), fetched 2026-12-30. Pages 4 and 5. Candidates register on the CAA portal and their training organisation books the sitting.
- [CAA, CAP1903B organisation guide](https://www.caa.co.uk/publication/download/17765), fetched 2026-12-30. Sections 7 and 8 explain candidate membership and exam bookings.
- [CAA, CAP1903E quick guide](https://www.caa.co.uk/publication/download/17771), fetched 2026-12-30. Booking and results procedure for organisations.
- [CAA, CAP1903F e-Services terms](https://www.caa.co.uk/publication/download/17773), fetched 2026-12-30. General aviation section on exam conduct and supplied materials.
- [CAA, Standards Document 11 register](https://www.caa.co.uk/data-and-publications/publications/documents/content/standards-document-11/), fetched 2026-12-30. Current revision 15 dated 30 August 2024.
- [CAA, Standards Document 11, procedures for GA theoretical knowledge examinations](https://www.caa.co.uk/publication/download/12697), fetched 2026-12-30. Sections 9.1.4 to 9.1.17 and 10. The examiner confirms time, count and pass mark. The booking confirmation lists equipment and the chart prescription is conditional.
- [CAA, Standards Document 11 Supplementary Amendment 2026/01 register](https://www.caa.co.uk/data-and-publications/publications/documents/content/standards-document-11-supplementary-amendment-2026-01/), fetched 2026-12-30. Version 1.1 dated 1 May 2026 corrects the contact address.
- [CAA, Supplementary Amendment 2026/01](https://www.caa.co.uk/publication/download/27720), fetched 2026-12-30. Effective 30 April 2026. It changes paper IMC examinations only.

The ordinary UK PPL paper is an online exam supervised by a ground examiner. Standards Document 11, 9.1.12 to 9.1.14 specifies the current 1:500,000 Southern England and Wales VFR chart where required. The Part-66L and balloon annexes address different candidates. The checked materials do not specify a 060 question count, time limit, language list, number of answer choices or official subtopic weights. The practice design uses four choices and equal marks, with 15 of 20 reaching 75%.

### Practice outline

Eight mixed tests each take one question from each topic in `topics.json`. The first twelve topics cover general navigation and the other eight cover radio navigation. Four training sets use the same 160 questions, 40 per set, for twelve dashboard steps in total. The weighting gives every test a calculation, a chart interpretation and an opportunity to use each principal radio aid.

| Segment | CAP2090E | Tasks | Per test |
| --- | --- | --- | --- |
| GEO | 061.01.01 to .03, .05 and 061.03.01 to .02 | Coordinates, arc and distance, time, sunlight, direct Mercator and Lambert | 3 |
| MAG | 061.01.04 and 061.02 | Direction conversions, magnetic fields, aircraft effects and compass indications | 2 |
| MAP | 061.03.03 | Plotting, scale, coverage, UK VFR chart symbols and terrain | 2 |
| DRV | 061.04 | Airspeed, true altitude, velocity triangle, time, fuel and unit conversions | 3 |
| FIX | 061.05 and 061.06 | Visual fixes, flight logs, wind checks, track and ETA revisions | 2 |
| ADF | 061.07 and 061.08.01 to .02 | Aerials, propagation, ground DF, NDB and ADF | 3 |
| VOR | 061.08.03 to .04 | Bearings, radials, range, errors and coverage | 2 |
| SAT | 061.09 and 061.10 | Radar, modes and codes, GPS principles, errors and display use | 3 |

GPS is the satellite system chosen under 061.10.01. The text exercises include the readings needed for each calculation. There is no chart facsimile, drawing tool, simulated flight computer, avionics panel, live position feed or in-flight assessment. No current waypoint, frequency, obstacle height, route clearance, specific beacon availability, magnetic variation, legal fuel reserve or operational minimum is assumed.

## UK law and commencement

- [UK Aircrew Regulation 1178/2011, consolidated contents](https://www.legislation.gov.uk/eur/2011/1178/contents), fetched 2026-12-30. Changes and outstanding effects checked against the individual provisions and later statutory instrument.
- [UK Part-FCL FCL.215](https://www.legislation.gov.uk/eur/2011/1178/annex/I/division/SUBPART+C/section/1/division/FCL.215), fetched 2026-12-30. Paragraph (a) lists Navigation as a common PPL subject.
- [UK Part-FCL FCL.025](https://www.legislation.gov.uk/eur/2011/1178/annex/I/division/SUBPART+A/division/FCL.025), fetched 2026-12-30. Paragraph (b)(1) gives the per-paper mark and excludes penalty marking. Paragraphs (b)(2), (4), (5) and (c) cover timing, retraining and validity.
- [Implementing Regulation 2019/1747](https://www.legislation.gov.uk/eur/2019/1747/adopted), fetched 2026-12-30. Article 2 and Annex point 2(b), with the 11 November 2019 FCL.025 timeline entry for the pass standard.
- [Implementing Regulation 2020/359](https://www.legislation.gov.uk/eur/2020/359/adopted), fetched 2026-12-30. Article 2 and Annex I points 4(a) and 18. Applicable to the PPL validity period and subject list from 8 April 2020.
- [SI 2021/1203, Aviation Safety (Amendment) (No. 3) Regulations](https://www.legislation.gov.uk/uksi/2021/1203/made), fetched 2026-12-30. Regulations 1 and 4(5). The PPL retake provision commenced on 20 November 2021.
- [SI 2026/1331 contents](https://www.legislation.gov.uk/uksi/2026/1331/contents/made), fetched 2026-12-30. Checked the specific commencement dates against the Aircrew amendments.
- [SI 2026/1331, Aviation Safety (Amendment) (No. 2) Regulations 2026 as made](https://www.legislation.gov.uk/uksi/2026/1331/made), fetched 2026-12-30. Regulations 2(2) and 5(3) apply the FCL.025 changes from 1 April 2027. The general 1 February commencement does not apply to this provision.

On 30 December 2026, an ordinary PPL applicant must pass all papers within 18 months from the end of the calendar month in which they first attempted a paper. Missing that limit or failing to pass a paper in four attempts triggers a full retake. The existing issue validity period is 24 months from successful completion.

From 1 April 2027 the new 18-month rule concerns CPL, ATPL and IR. A PPL applicant must undertake further training before retaking a failed paper. For licence issue all passes must fall within the preceding 36 months including the application day. Neither the 75% mark nor the ban on penalty marking changes. The practice questions and landing omit timing and retake advice. Recheck transitional cases when CAA guidance is updated.

## UK charts, units, navigation aids and notices

- [NATS, UK AIP publication index](https://nats-uk.ead-it.com/cms-nats/opencms/en/Publications/AIP/), fetched 2026-12-30. The edition in force is AIRAC 13/2026, 24 December. January and February 2027 editions are available in advance. Use this index if an archived cycle moves.
- [UK AIP GEN 2.1, Measuring system](https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-GEN-2.1-en-GB.html), fetched 2026-12-30. Sections 1 to 4 on the international nautical mile, wind references, UTC, summer hours, WGS84 and vertical datums.
- [UK AIP GEN 3.2, Aeronautical charts](https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-GEN-3.2-en-GB.html), fetched 2026-12-30. Sections 1, 2, 4.1, 4.2 and 5. NATS publishes on behalf of the CAA. Chart revision, projections and the low-QNH limitation on the quarter-million series.
- [UK AIP GEN 3.4, Communication services](https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-GEN-3.4-en-GB.html), fetched 2026-12-30. Sections 3.1.2 to 3.1.10 on radio navigation, DF accuracy, NDB errors, designated operational coverage and offset DME.
- [UK AIP ENR 1.6, ATS surveillance services and procedures](https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-ENR-1.6-en-GB.html), fetched 2026-12-30. Section 2 on SSR pressure reporting and the meaning of special-purpose Mode A codes. No carriage obligation or legal exceptions tested.
- [UK AIP ENR 4.1, Radio navigation aids](https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-ENR-4.1-en-GB.html), fetched 2026-12-30. Coverage and remarks columns. No station details used as facts.
- [UK AIP ENR 4.3, GNSS](https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-ENR-4.3-en-GB.html), fetched 2026-12-30. UK use of GPS and information about augmentation.
- [UK AIP January 2027 GEN 2.1](https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-01-21-AIRAC/html/eAIP/EG-GEN-2.1-en-GB.html), fetched 2026-12-30. Advance comparison of units and time conventions.
- [UK AIP January 2027 GEN 3.2](https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-01-21-AIRAC/html/eAIP/EG-GEN-3.2-en-GB.html), fetched 2026-12-30. The change is in contact information.
- [UK AIP January 2027 GEN 3.4](https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-01-21-AIRAC/html/eAIP/EG-GEN-3.4-en-GB.html), fetched 2026-12-30. No change to the radio aid rules used here.
- [UK AIP January 2027 ENR 1.6](https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-01-21-AIRAC/html/eAIP/EG-ENR-1.6-en-GB.html), fetched 2026-12-30. No change to relevant SSR concepts.
- [UK AIP February 2027 GEN 2.1](https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-02-18-AIRAC/html/eAIP/EG-GEN-2.1-en-GB.html), fetched 2026-12-30. Same time and measurement rules.
- [UK AIP February 2027 GEN 3.2](https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-02-18-AIRAC/html/eAIP/EG-GEN-3.2-en-GB.html), fetched 2026-12-30. Contact changes leave chart properties intact.
- [UK AIP February 2027 GEN 3.4](https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-02-18-AIRAC/html/eAIP/EG-GEN-3.4-en-GB.html), fetched 2026-12-30. No relevant change to the navigation aid text.
- [UK AIP February 2027 ENR 1.6](https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-02-18-AIRAC/html/eAIP/EG-ENR-1.6-en-GB.html), fetched 2026-12-30. No relevant change to the SSR text.
- [NATS, VFR charts](https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/vfr-charts/), fetched 2026-12-30. Official chart series and amendment links.
- [NATS, 1:500,000 chart amendments](https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/vfr-charts/1500k-chart-amendments/), fetched 2026-12-30. Coverage, relief, obstacle depiction and official legend.
- [NATS, 1:250,000 chart amendments](https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/vfr-charts/1250k-chart-amendments/), fetched 2026-12-30. Relief and scale comparison. Use the specific vertical limitations and exceptions from GEN 3.2 section 4.2.2.1.
- [NATS, VFR chart resources](https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/vfr-charts/Resources/), fetched 2026-12-30. VFR obstacle data and reference material.
- [NATS, Southern England and Wales amendments](https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/vfr-charts/1500k-chart-amendments/southern-england-and-wales/), fetched 2026-12-30. Edition 52. Checked changes through December and future January 2027 updates, which concern specific sites and contacts.
- [NATS, Aeronautical Chart ICAO 1:500,000 legend](https://nats-uk.ead-it.com/cms-nats/export/sites/default/en/Charts/vfr-charts/1500k-chart-amendments/HALFLEGENDA4_2025.pdf), fetched 2026-12-30. Current printable legend linked by the 1:500,000 page. The file name includes 2025. Use symbol conventions, not example figures.
- [NATS, UK AIP supplements and circulars](https://nats-uk.ead-it.com/cms-nats/opencms/en/Publications/aip-supplements/), fetched 2026-12-30. Checked jamming notices, ground aid withdrawals and temporary restrictions. Excluded local services and temporary conditions.
- [UK AIC P 046/2023, Radio frequency jamming in the UK](https://nats-uk.ead-it.com/cms-nats/opencms/en/Publications/aip-supplements/EG_Circ_2023_P_046_en.pdf), fetched 2026-12-30. Sections 3.3, 5 and 7.5 on interference with GNSS and moving maps. Listed until further notice.
- [GOV.UK, When do the clocks change?](https://www.gov.uk/when-do-the-clocks-change), fetched 2026-12-30. UK local time cross-check for summer and winter.

The NATS quarter-million overview uses the shorthand FL50 and 5000 ft AMSL. The specific AIP text uses 5000 ft ALT and describes additional airspace shown, exceptions and the need to consult the half-million under low QNH. Flight levels are pressure surfaces. No item treats FL50 and 5000 ft altitude as interchangeable. Use the NATS chart legend for obstacle portrayal. The Skyway Code's 300 ft terrain allowance in its MEF explanation serves a different purpose from the legend's 100 m land obstacle threshold.

## CAA guidance and aviation science

- [CAA, CAP 413 register](https://www.caa.co.uk/data-and-publications/publications/documents/content/cap-413/), fetched 2026-12-30. The register dates edition 24 to 21 April 2026. The manual lists 30 April in its edition history. Both give 1 July 2026 as the effective date.
- [CAA, Radiotelephony Manual, edition 24](https://www.caa.co.uk/media/km2juvmx/cap413-edition-24-radio-telephony.pdf), fetched 2026-12-30. Chapter 6 paragraphs 6.36 to 6.40 for VDF and accuracy classes.
- [CAA, CAP 413 supplementary instructions](https://www.caa.co.uk/data-and-publications/publications/publication-series/cap-413-supplementary-instructions-si/), fetched 2026-12-30. The current and future filter returned no supplement changing direction finding.
- [CAA, CAP 1535 publication record](https://www.caa.co.uk/data-and-publications/publications/documents/content/cap1535/), fetched 2026-12-30. The current Skyway Code is version 4, 28 November 2023.
- [CAA, The Skyway Code update page](https://www.caa.co.uk/general-aviation/safety-topics/the-skyway-code/), fetched 2026-12-30. Checked the MATZ and air/ground service corrections. They do not affect the planning guidance used here.
- [CAA, The Skyway Code, screen edition v4](https://www.caa.co.uk/media/b5jd2xk3/cap1535s.pdf), fetched 2026-12-30. Screen pages 42 to 44 cover the pilot log, obstacles and route planning. Also checked fuel planning and electronic conspicuity.
- [CAA, Safety Sense collection](https://www.caa.co.uk/general-aviation/safety-topics/safety-sense-leaflets/), fetched 2026-12-30. Links the GPS and moving map publications from the current GA safety page.
- [CAA, Safety Sense 25 record](https://www.caa.co.uk/data-and-publications/publications/documents/content/safety-sense-leaflet-25/), fetched 2026-12-30. Current issue dated 1 October 2009.
- [CAA, Safety Sense 25, Use of GPS](https://www.caa.co.uk/media/zrffibcd/ga_srg_09webssl25october.pdf), fetched 2026-12-30. Stable receiver principles, anomalies and cross-checks in sections 2, 6 to 10 and 12. Exclude legacy approvals, service forecasts, equipment generations and accuracy figures.
- [CAA, Safety Sense 29 record](https://www.caa.co.uk/data-and-publications/publications/documents/content/safety-sense-leaflet-29/), fetched 2026-12-30. Version 2, dated 7 February 2022.
- [CAA, Safety Sense 29, VFR Moving Map Devices](https://www.caa.co.uk/media/ytknwgk5/safetysense29-moving-maps-v2.pdf), fetched 2026-12-30. The linked file bears November 2021. Planning, display settings, device handling, airborne checks and risks. The AIC also addresses GNSS loss.
- [British Geological Survey, The Earth's Magnetic Field](https://geomag.bgs.ac.uk/education/earthmag.html), fetched 2026-12-30. Sections 2.1, 3 and 4.1, field components, magnetic variation and direction.
- [GPS.gov, The Global Positioning System](https://www.gps.gov/gps), fetched 2026-12-30. Service owner overview of satellite broadcasts and the space, control and user segments.
- [GPS.gov, GPS Accuracy](https://www.gps.gov/gps-accuracy), fetched 2026-12-30. Accuracy FAQ on satellite geometry, blockage, reflection and atmospheric effects. No quoted performance promise.
- [US National Weather Service, Twilight](https://www.weather.gov/fsd/twilight), fetched 2026-12-30. Astronomical definition of civil twilight, independent check only. No night flying law.

### Technical references and calculation conventions

CAP2090E supplies the task list. The following public UK Central Flying School manuals support the stable mathematics and instrument principles. References such as AP3456 9-4 para 11 mean volume 9, chapter 4, numbered paragraph 11. Only principles shared with civil PPL navigation are used. No military procedures, installation limits, service frequencies, specific equipment settings, historical satellite counts or old operational rules apply. For UK conventions the CAA and current AIP control.

- [UK Ministry of Defence, January 2020 publication index](https://www.gov.uk/government/publications/foi-responses-released-by-mod-week-commencing-13-january-2020), fetched 2026-12-30. Official public release of AP3456, the Central Flying School Manual of Flying. Individual chapters have their own dates.
- [AP3456 volume 9, Navigation](https://assets.publishing.service.gov.uk/media/5e18b94740f0b65dcaba9817/Volume_09_Navigation.pdf), fetched 2026-12-30. Chapters 1 to 9, 11, 12, 15, 19, 21 and 24. Chapter 12 p6 gives the summer and winter solstices. Geometry, projections, DR, wind, fixes, time, fuel and map reading. The chapter revisions include July 2010 for 1, 2, 4 and 8, March 2011 for 19, September 2012 for 5, 6, 9 and 11 and February 2016 for 3.
- [AP3456 volume 5, Flight Instruments](https://assets.publishing.service.gov.uk/media/5e18affaed915d3b1410a57f/Volume_05_Flight_Instruments.pdf), fetched 2026-12-30. Chapters 1, 2, 5, 10 and 15. Pressure instruments, true altitude, airspeed, direct magnetic compass and aircraft effects.
- [AP3456 volume 7, Avionics](https://assets.publishing.service.gov.uk/media/5e18b074ed915d3b08797c2d/Volume_07_Avionics.pdf), fetched 2026-12-30. Chapters 3, 5 to 8 and 14 on VHF range, DF principles, VOR, DME, GPS ranging and secondary radar.
- [AP3456 volume 11, Radar](https://assets.publishing.service.gov.uk/media/5e18b9a3ed915d3b15939ad9/Volume_11_Radar.pdf), fetched 2026-12-30. Chapters 1 to 3 and 5, pulse radar, display, clutter and Doppler principles.
- [AP3456 volume 13, Maths and Physics](https://assets.publishing.service.gov.uk/media/5e18bd31ed915d3b06f2b7b4/Volume_13_Maths_and_Physics.pdf), fetched 2026-12-30. Chapters 4, 7 and 10 for vectors, unit conversions and right-triangle calculations.
- [AP3456 volume 14, Electronics](https://assets.publishing.service.gov.uk/media/5e18bd4eed915d3b0e875d5e/Volume_14_Electronics.pdf), fetched 2026-12-30. Chapters 19 and 21 for aerials, wavelength and propagation by frequency band.
- [FAA, Aviation Handbooks and Manuals](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation), fetched 2026-12-30. Cross-checked generic flight instrument principles against current civil editions and their listed amendments. No US operational rules, chart conventions or US service volumes apply.
- [FAA, Pilot's Handbook of Aeronautical Knowledge 8083-25C](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/faa-h-8083-25c.pdf), fetched 2026-12-30. Chapters 8 and 16, compass behaviour, dead reckoning (p16-13), flight calculations and radio aid interpretation including Tracking With VOR (pp16-25 to 16-26). Glossary pG-8 covers the cone of confusion.
- [FAA, 2025 handbook addendum](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/PHAK_Addendum_(MOSAIC).pdf), fetched 2026-12-30. MOSAIC changes concern US certification. No change to the geometry or physical principles used.
- [FAA, Instrument Flying Handbook 8083-15B](https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/FAA-H-8083-15B.pdf), fetched 2026-12-30. Chapter 9, basic ADF display, relative bearings and VOR indication principles. Radar Limitations, p9-48 items 2 and 4, explains terrain shielding.
- [FAA, Instrument Flying Handbook errata](https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/ifh_errata.pdf), fetched 2026-12-30. October 2014 corrections include ADF graphic 9-7, compass figure 5-20 and the VOR deviation value on p9-11. Neither graphic used.
- [FAA, Instrument Flying Handbook Addendum A](https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/ifh_addendum.pdf), fetched 2026-12-30. Angle of attack indicators, outside scope.
- [FAA, Instrument Flying Handbook Addendum B](https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/ifh_addendum_b.pdf), fetched 2026-12-30. ILS false courses, outside scope.

An international NM is exactly 1852 m. One minute of latitude per NM and the cosine rule for longitude are spherical planning approximations. Local tracks use plane geometry. Wind directions are from, vector arrows point towards, headings and tracks use the same north reference before combination. Use steady wind and speed over stated legs. Treat a one-in-sixty estimate as an approximation and distinguish gaining the original line from paralleling it. Keep intermediate precision until the stated rounding. Fuel calculations concern quantities and rates under stated assumptions only.

## Edition decisions

```source-review
[
  {
    "kind": "exam",
    "topic": "UK Part-FCL private pilot Navigation 060 for aeroplanes and helicopters",
    "authority": "https://www.caa.co.uk/publication/download/18292",
    "crossCheck": "https://www.caa.co.uk/general-aviation/pilot-training-organisations/ga-theoretical-knowledge-e-exams/",
    "edition": "CAA CAP2090E version 1, January 2020 footer and January 2021 register",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current register and exam directory point to the same syllabus. The directory confirms the online route under a ground examiner. No replacement date or 2027 syllabus was identified. Counts and weights are for practice."
  },
  {
    "kind": "guidance",
    "topic": "Booking, briefing, materials and the chart when required",
    "authority": "https://www.caa.co.uk/publication/download/12697",
    "crossCheck": "https://www.caa.co.uk/publication/download/27720",
    "edition": "CAA Standards Document 11 revision 15 with SA 2026/01",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The active register dates revision 15 to 30 August 2024 without a separate start date. The April 2026 change concerns only IMC papers. Section 9 and the candidate guide still agree."
  },
  {
    "kind": "law",
    "topic": "Navigation as a common PPL subject",
    "authority": "https://www.legislation.gov.uk/eur/2011/1178/annex/I/division/SUBPART+C/section/1/division/FCL.215",
    "crossCheck": "https://www.legislation.gov.uk/eur/2020/359/adopted",
    "edition": "UK Aircrew FCL.215(a), Annex I point 18 of 2020/359",
    "checked": "2026-12-30",
    "effective": "2020-04-08",
    "outcome": "confirmed",
    "finding": "The amended subject list includes Navigation. Both CAA licence pages and the current directory agree. SI 2026/1331 does not change that subject list."
  },
  {
    "kind": "law",
    "topic": "Pass standard and marking on each individual paper",
    "authority": "https://www.legislation.gov.uk/eur/2011/1178/annex/I/division/SUBPART+A/division/FCL.025",
    "crossCheck": "https://www.legislation.gov.uk/eur/2019/1747/adopted",
    "edition": "FCL.025(b)(1) and Annex point 2(b) of 2019/1747",
    "checked": "2026-12-30",
    "effective": "2019-11-11",
    "outcome": "confirmed",
    "finding": "The consolidated text and amending provision give 75% of allocated marks and no penalty. SI 2026/1331 does not amend paragraph (b)(1)."
  },
  {
    "kind": "law",
    "topic": "PPL retakes and completion period through March 2027",
    "authority": "https://www.legislation.gov.uk/eur/2011/1178/annex/I/division/SUBPART+A/division/FCL.025",
    "crossCheck": "https://www.legislation.gov.uk/uksi/2026/1331/made",
    "edition": "FCL.025(b)(2), (4), (5) and (c), including SI 2021/1203",
    "checked": "2026-12-30",
    "effective": "2021-11-20",
    "outcome": "confirmed",
    "finding": "Regulations 2(2) and 5(3) of SI 2026/1331 change validity and retakes in April. The present 18-month completion rule, four-attempt threshold and 24-month validity remain in the current text. No retake advice is presented to candidates.",
    "until": "2027-04-01"
  },
  {
    "kind": "standard",
    "topic": "Units, time, coordinates and height references",
    "authority": "https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-GEN-2.1-en-GB.html",
    "crossCheck": "https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-02-18-AIRAC/html/eAIP/EG-GEN-2.1-en-GB.html",
    "edition": "UK AIP AIRAC 13/2026, GEN-2.1",
    "checked": "2026-12-30",
    "effective": "2026-12-24",
    "outcome": "confirmed",
    "finding": "Sections 1 to 4 still specify WGS84, UK time conventions and international units. Checked the advance 21 January and 18 February 2027 issues separately.",
    "until": "2027-01-21"
  },
  {
    "kind": "standard",
    "topic": "UK aeronautical chart series and projection",
    "authority": "https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-GEN-3.2-en-GB.html",
    "crossCheck": "https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-02-18-AIRAC/html/eAIP/EG-GEN-3.2-en-GB.html",
    "edition": "UK AIP AIRAC 13/2026, GEN-3.2",
    "checked": "2026-12-30",
    "effective": "2026-12-24",
    "outcome": "confirmed",
    "finding": "Chart specifications in section 4 agree across the cycles. The contact details change. Checked the advance 21 January and 18 February 2027 issues separately.",
    "until": "2027-01-21"
  },
  {
    "kind": "standard",
    "topic": "VDF, radio beacon performance and interference",
    "authority": "https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-GEN-3.4-en-GB.html",
    "crossCheck": "https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-02-18-AIRAC/html/eAIP/EG-GEN-3.4-en-GB.html",
    "edition": "UK AIP AIRAC 13/2026, GEN-3.4",
    "checked": "2026-12-30",
    "effective": "2026-12-24",
    "outcome": "confirmed",
    "finding": "Section 3.1 retains the same VDF classes, DOC, DME offset and NDB limitations. Checked the advance 21 January and 18 February 2027 issues separately.",
    "until": "2027-01-21"
  },
  {
    "kind": "standard",
    "topic": "Secondary radar indications and codes",
    "authority": "https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-ENR-1.6-en-GB.html",
    "crossCheck": "https://www.aurora.nats.co.uk/htmlAIP/Publications/2027-02-18-AIRAC/html/eAIP/EG-ENR-1.6-en-GB.html",
    "edition": "UK AIP AIRAC 13/2026, ENR-1.6",
    "checked": "2026-12-30",
    "effective": "2026-12-24",
    "outcome": "confirmed",
    "finding": "Section 2 retains the same mode and code meanings. The bank excludes operating mandates and local code allocations. Checked the advance 21 January and 18 February 2027 issues separately.",
    "until": "2027-01-21"
  },
  {
    "kind": "guidance",
    "topic": "Quarter-million chart vertical coverage",
    "authority": "https://www.aurora.nats.co.uk/htmlAIP/Publications/2026-12-24-AIRAC/html/eAIP/EG-GEN-3.2-en-GB.html",
    "crossCheck": "https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/vfr-charts/1500k-chart-amendments/",
    "edition": "UK AIP GEN 3.2 paragraph 4.2.2.1",
    "checked": "2026-12-30",
    "effective": "2026-12-24",
    "outcome": "resolved",
    "finding": "Use the detailed AIP limitation of 5000 ft ALT and its low-QNH warning. The shorter NATS summary pairs a flight level with an altitude. These references may differ, so their equivalence is excluded.",
    "until": "2027-01-21",
    "conflict": "https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/vfr-charts/1250k-chart-amendments/"
  },
  {
    "kind": "product",
    "topic": "Southern England and Wales paper chart",
    "authority": "https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/vfr-charts/1500k-chart-amendments/southern-england-and-wales/",
    "crossCheck": "https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/Chart-Schedule/",
    "edition": "NATS 2171CD edition 52",
    "checked": "2026-12-30",
    "effective": "2026-03-19",
    "outcome": "confirmed",
    "finding": "NATS lists edition 53 for 18 March 2027. Announced January changes concern local details outside the exercises. The landing points to the current chart.",
    "until": "2027-03-18"
  },
  {
    "kind": "guidance",
    "topic": "UK half-million chart legend",
    "authority": "https://nats-uk.ead-it.com/cms-nats/export/sites/default/en/Charts/vfr-charts/1500k-chart-amendments/HALFLEGENDA4_2025.pdf",
    "crossCheck": "https://nats-uk.ead-it.com/cms-nats/opencms/en/Charts/vfr-charts/1500k-chart-amendments/",
    "edition": "NATS printable 1:500,000 legend, file marked 2025",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live NATS amendment page links this file. No separate effective date appears for the legend. Current local corrections were checked on the sheet page."
  },
  {
    "kind": "guidance",
    "topic": "UK ground direction finding",
    "authority": "https://www.caa.co.uk/media/km2juvmx/cap413-edition-24-radio-telephony.pdf",
    "crossCheck": "https://www.caa.co.uk/data-and-publications/publications/publication-series/cap-413-supplementary-instructions-si/",
    "edition": "CAP 413 edition 24",
    "checked": "2026-12-30",
    "effective": "2026-07-01",
    "outcome": "confirmed",
    "finding": "Chapter 6 direction finding agrees with the current AIP. The active and future supplementary instruction list showed no later change."
  },
  {
    "kind": "guidance",
    "topic": "Flight log, elevation figures and chart planning",
    "authority": "https://www.caa.co.uk/media/b5jd2xk3/cap1535s.pdf",
    "crossCheck": "https://www.caa.co.uk/general-aviation/safety-topics/the-skyway-code/",
    "edition": "CAA CAP 1535 version 4, November 2023",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live page identifies version 4 without an activation date. Corrections concern MATZ terminology and AGCS. Current symbol conventions come from the NATS chart legend."
  },
  {
    "kind": "guidance",
    "topic": "GPS checks and display interpretation",
    "authority": "https://www.caa.co.uk/media/zrffibcd/ga_srg_09webssl25october.pdf",
    "crossCheck": "https://www.caa.co.uk/data-and-publications/publications/documents/content/safety-sense-leaflet-25/",
    "edition": "Safety Sense 25, October 2009",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The CAA lists this leaflet as current without a separate start date. Only stable receiver geometry and cross-checks are used, read with the newer moving map leaflet."
  },
  {
    "kind": "guidance",
    "topic": "Use of portable VFR moving maps",
    "authority": "https://www.caa.co.uk/media/ytknwgk5/safetysense29-moving-maps-v2.pdf",
    "crossCheck": "https://www.caa.co.uk/data-and-publications/publications/documents/content/safety-sense-leaflet-29/",
    "edition": "Safety Sense 29 version 2, February 2022 register",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current record and Safety Sense collection link the same November 2021 text. No separate effective date appears. The later AIC confirms GNSS loss can affect display warnings."
  },
  {
    "kind": "guidance",
    "topic": "Radio interference affecting navigation",
    "authority": "https://nats-uk.ead-it.com/cms-nats/opencms/en/Publications/aip-supplements/EG_Circ_2023_P_046_en.pdf",
    "crossCheck": "https://nats-uk.ead-it.com/cms-nats/opencms/en/Publications/aip-supplements/",
    "edition": "UK AIC P 046/2023",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The active UK list shows the 1 June 2023 issue until further notice without a separate start date. Use its general effects on GNSS and moving maps only."
  },
  {
    "kind": "product",
    "topic": "GPS signals, geometry and accuracy",
    "authority": "https://www.gps.gov/gps",
    "crossCheck": "https://www.gps.gov/gps-accuracy",
    "edition": "GPS.gov system overview and accuracy FAQ",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both current operator pages describe the system without a separate edition start. Satellite and receiver effects are distinguished. Actual constellation counts, receiver specifications and service accuracy guarantees are excluded."
  },
  {
    "kind": "guidance",
    "topic": "Physical navigation and calculation principles",
    "authority": "https://assets.publishing.service.gov.uk/media/5e18b94740f0b65dcaba9817/Volume_09_Navigation.pdf",
    "crossCheck": "https://www.gov.uk/government/publications/foi-responses-released-by-mod-week-commencing-13-january-2020",
    "edition": "UK Central Flying School AP3456 public release, January 2020",
    "checked": "2026-12-30",
    "effective": null,
    "outcome": "confirmed",
    "finding": "This official edition has per-chapter revision dates and no civil effective date. Use the geometric and physical principles shared with civil practice. The current CAA and UK AIP remain the sources for operations and chart conventions."
  }
]
```

## Added when questions were rechecked, December 30, 2026

- [FAA, Pilot's Handbook of Aeronautical Knowledge 8083-25C, chapter 16](https://www.faa.gov/sites/faa.gov/files/18_phak_ch16.pdf) (fetched 2026-12-30).
- [FAA, Aeronautical Information Manual, chapter 4 section 5, Surveillance Systems](https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html) (fetched 2026-12-30).
