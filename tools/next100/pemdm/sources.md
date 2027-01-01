# PEMDM independent practice

All questions are original. This project targets the US PE Mechanical Machine Design and Materials exam in English. The 2027 date denotes the practice year.

## National testing and 2027 availability

- [California Board for Professional Engineers, Land Surveyors, and Geologists, 2027 Exam Schedule](https://bpelsg.ca.gov/applicants/exam_schedule_final_filing_dates.pdf), fetched 2026-12-31. PDF pages 5 and 7 show continuous computer-based PE Mechanical testing in 2027. Use this government schedule as the public exam reference.
- [Nebraska Board of Engineers and Architects, Principles and Practice of Engineering Exam](https://ea.nebraska.gov/principles-and-practice-engineering-pe-exam), fetched 2026-12-31. National PE administrator and computer-based delivery.
- [Texas Board of Professional Engineers and Land Surveyors, Engineering Exams](https://pels.texas.gov/lic_exams.htm), fetched 2026-12-31. PE examination name, delivery mode and variable schedules across disciplines.

The state pages establish the testing context. None of their state-specific licensing, approval or application rules are part of this national practice.

## Private verification record for scope and format

The following owner references record factual metadata from the earlier 2026-12-31 scope review. Keep them out of public links, automated checks and instructional content. Do not reproduce or adapt owner documents, questions, exercises or supplied reference materials.

- NCEES PE Mechanical exam directory, `https://ncees.org/exams/pe-exam/mechanical/`, fetched 2026-12-31. Identifies the distinct machine design track, exam length and appointment.
- NCEES PE Mechanical Machine Design and Materials scope, `https://ncees.org/wp-content/uploads/2025/10/MDM_Oct-2025_CBT32.pdf`, fetched 2026-12-31. October 2025 applicability, scope, counts, response formats and units.
- NCEES Examinee Guide, November 2026, `https://ncees.org/wp-content/uploads/2026/11/NCEESExamGuide_November-2026_3.pdf`, fetched 2026-12-31. Pages 3 and 17 for format and 2027 scheduling. The machine design track lists SI and US customary units with no separate design standards.
- NCEES Examinee Guide directory, `https://ncees.org/examinee-guide/`, fetched 2026-12-31. Bulletin edition check.
- NCEES News, `https://ncees.org/about/news/`, fetched 2026-12-31. No newer transition identified for this track.
- NCEES exam preparation errata, `https://ncees.org/exams/exam-prep-errata/`, fetched 2026-12-31. Checked for issues affecting scope. Practice publication changes do not control the examination outline.

The exam includes 80 questions, 8 hours for answering and a 9-hour appointment. Real delivery includes alternative item types. The four independent 50-question sets use single-answer multiple choice and raw scores only. They omit interactive responses, the exam software and licensed electronic handbook. They make no pass prediction.

## Coverage calculation

The six scope ranges reviewed in December 2026 have midpoints 14, 21.5, 11.5, 11.5, 20 and 10. Normalize by their sum of 88.5 and multiply by 50. Largest remainders allocate the three remaining places to design, manufacturing and joints. Joints wins the tie with drives by outline order.

| Practice area | Per test | Pool | Segment detail |
| --- | ---: | ---: | --- |
| Design choices and engineering practice | 8 | 32 | BAS 8 |
| Strength and deformation | 12 | 48 | LOD 5 and STR 7 |
| Joints and connections | 7 | 28 | JNT 7 |
| Power transmission | 6 | 24 | DRV 6 |
| Machine components and systems | 11 | 44 | MOT 6 and SYS 5 |
| Manufacturing and analysis | 6 | 24 | FAB 6 |

Each of the 25 topics has its own allocation in topics.json. Use one distinct fact per problem. Check at least 120 worked design decisions or calculations with multiple inputs manually, since the person-label detector does not identify engineering scenarios.

## Technical sources and exclusions

These references support stable physical relationships and engineering methods only. The practice does not test law, a code edition, licensed tables, product limits, aircraft maintenance policy or an agency's application procedures. Historical engineering texts are used for underlying mechanics and measurement principles. Provide any required design factors, material data, loading assumptions or empirical coefficients in the problem. Exclude publisher examples and their numbers.

The source codes below resolve the locators in facts.py. PDF page numbers count from the cover, including any unprinted front matter. Web section names and the lines of the extracted text identify other passages.

Two printed inconsistencies were excluded. For present value, use the denominator in NIST AMS 200-5 equation 2, also confirmed by the cash flow equation, rather than the preceding description of the exponent. For restrained thermal expansion, use strain compatibility and the constitutive equations on the Illinois formula sheet. The Illinois axial page mislabels a stress as a force immediately after its zero-extension equation.

- **AC** [FAA Advisory Circular 43.13-1B, Acceptable Methods, Techniques, and Practices, Aircraft Inspection and Repair](https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_43.13-1B_w-chg1.pdf), fetched 2026-12-31. Welding and nondestructive test physics in chapters 4 and 5. No aircraft repair policy.
- **AMG** [FAA Aviation Maintenance Technician Handbook, General (2023)](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/amtg_handbook.pdf), fetched 2026-12-31. Section views, pressure laws, metal treatment, fasteners, finishing tools and dimensional measurement.
- **AMS** [NIST Advanced Manufacturing Series 200-5, Investment Analysis Methods](https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.200-5.pdf), fetched 2026-12-31. Discounted costs, investment timing, comparisons and recovery of initial cost.
- **AUB** [Auburn University, Mechanical Transmission Components, Selection and Application](https://www.eng.auburn.edu/~dbeale/MECH4240-50/Quick_Overview_MECH3230_Mechanical_Components1.pdf), fetched 2026-12-31. Plain bearing pressure and sliding speed. Exclude catalog limits.
- **BOLTS** [Sandia National Laboratories, SAND2008-0371, Guideline for Bolted Joint Design and Analysis, version 1.0](https://www.osti.gov/servlets/purl/929124), fetched 2026-12-31. Spring models, thermal mismatch, thread area, eccentric loads, fatigue models and explicitly identified interaction methods. No prescribed load factors.
- **BRG** [University of Utah, ME EN 7960, Rotary Rolling Contact Bearings](https://my.mech.utah.edu/~me7960/lectures/Topic10-RotaryRollingContactBearings.pdf), fetched 2026-12-31. Basic life models, load exponents, reliability and equivalent load. Supply factors in the exercise.
- **CTRL** [DOE Fundamentals Handbook, Instrumentation and Control, volume 2, 1013/2-92](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1013-92-VOL2.pdf), fetched 2026-12-31. Proportional band, steady-state offset and derivative response.
- **DRAW1** [DOE Fundamentals Handbook, Engineering Symbology, Prints, and Drawings, volume 1, 1016/1-93](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1016-93_VOL1.pdf), fetched 2026-12-31. Scale ratios on an accurately scaled drawing.
- **DRAW2** [DOE Fundamentals Handbook, Engineering Symbology, Prints, and Drawings, volume 2, 1016/2-93](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1016-93_VOL2.pdf), fetched 2026-12-31. Individual dimensions, general tolerance and worst-case additive chains. Exclude edition-specific drafting rules.
- **DYM** [Harvey Mudd College, Consistent Derivations of Spring Rates for Helical Springs](https://pages.hmc.edu/dym/16-JMD2009SpringRates.pdf), fetched 2026-12-31. Extension rate of a closely coiled helical spring from wire, coil and active-coil data.
- **ELECT** [DOE Fundamentals Handbook, Electrical Science, volume 1, 1011/1-92](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL1.pdf), fetched 2026-12-31. Equivalent resistance in a two-branch parallel network.
- **FATIGUE** [FHWA, Manual for Repair and Retrofit of Fatigue Cracks in Steel Bridges, March 2013](https://www.govinfo.gov/content/pkg/GOVPUB-TD2-PURL-gpo171068/pdf/GOVPUB-TD2-PURL-gpo171068.pdf), fetched 2026-12-31. Residual stress and weld-toe fatigue. No bridge repair procedures or code values.
- **FCOMP** [FAA Composite Structural Engineering Technology Safety Awareness Course, DOT/FAA/TC-21/35, March 2022](https://rosap.ntl.bts.gov/view/dot/62771/dot_62771_DS1.pdf), fetched 2026-12-31. Load paths, overlap behavior, surface preparation and mechanical fastener failure modes. Exclude certification requirements.
- **FITS** [Thiagarajar College of Engineering, Assembly Engineering, 14MEPR0](https://www.tce.edu/sites/default/files/PDF/Mech-Assembly-Engineering.pdf), fetched 2026-12-31. Limit dimensions and clearance or interference arithmetic. No standardized fit tables.
- **FRAC** [Massachusetts Institute of Technology, Introduction to Fracture Mechanics](https://web.mit.edu/course/3/3.11/www/modules/frac.pdf), fetched 2026-12-31. Stress intensity from stress, crack length and a geometry factor.
- **GAU** [NIST/SEMATECH e-Handbook of Statistical Methods, 2.5.5 Propagation of error considerations](https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm), fetched 2026-12-31. Independent uncertainty contributions only.
- **GEAR** [NASA Reference Publication 1152, Gearing](https://fab.cba.mit.edu/classes/865.18/mechanisms/gears/nasa-gearing.pdf), fetched 2026-12-31. Normal, transmitted and radial components of spur gear tooth load. Copy hosted by the Massachusetts Institute of Technology.
- **GRID** [NASA Glenn Research Center, Examining Spatial (Grid) Convergence](https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html), fetched 2026-12-31. Grid refinement and spatial discretization error.
- **HYD** [DOE Fundamentals Handbook, Mechanical Science, volume 2, 1018/2-93](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1018-93_VOL2.pdf), fetched 2026-12-31. Pressure-actuated valves, spring return and compressor intercooling.
- **IAC** [University of Memphis, CIVL 3131, Steel Design, Connections 7.10 and 7.11](https://www.ce.memphis.edu/3131/notes/pdfs/Chapter_7.11_connections.pdf), fetched 2026-12-31. Equal-leg fillet geometry and the direct throat shear model only.
- **IAXL** [University of Illinois, Introductory Solid Mechanics, Axial Loading](https://mechref.engr.illinois.edu/sol/axial.html), fetched 2026-12-31. Bar stiffness, deformation, superposition, compatibility and thermal strain.
- **IBEND** [University of Illinois, Introductory Solid Mechanics, Beams in Bending](https://mechref.engr.illinois.edu/sol/bending.html), fetched 2026-12-31. Curvature, section modulus, transformed sections and eccentric loading.
- **IBUCK** [University of Illinois, Introductory Solid Mechanics, Buckling of Beams](https://mechref.engr.illinois.edu/sol/buckling.html), fetched 2026-12-31. Euler instability and spring stabilization of two hinged rigid links.
- **ICAP** [NIST/SEMATECH e-Handbook of Statistical Methods, 6.1.6 What is Process Capability?](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm), fetched 2026-12-31. Two-sided process capability indices.
- **IEXP** [NIST/SEMATECH e-Handbook of Statistical Methods, 8.1.6.1 Exponential](https://www.itl.nist.gov/div898/handbook/apr/section1/apr161.htm), fetched 2026-12-31. Constant-hazard model, reliability and expected lifetime.
- **IFRM** [University of Illinois, TAM 251 Equation Sheet, April 2019](https://mechref.engr.illinois.edu/sol/FormulaSheet.pdf), fetched 2026-12-31. Elastic stress, strain, yield criteria, area properties, column effective lengths and beam deflection.
- **IMAT** [University of Illinois, Introductory Solid Mechanics, Material Properties](https://mechref.engr.illinois.edu/sol/material.html), fetched 2026-12-31. Stress-strain behavior, isotropy, Poisson contraction, shear modulus and strain energy.
- **IPAR** [NIST/SEMATECH e-Handbook of Statistical Methods, 8.1.8.3 Parallel or redundant model](https://www.itl.nist.gov/div898/handbook/apr/section1/apr183.htm), fetched 2026-12-31. Independent parallel failure probabilities.
- **IPRES** [University of Illinois, Introductory Solid Mechanics, Pressure Vessels](https://mechref.engr.illinois.edu/sol/pressure.html), fetched 2026-12-31. Thin-shell membrane stresses, pressure difference, end force and radial stress. No code design limits.
- **ISER** [NIST/SEMATECH e-Handbook of Statistical Methods, 8.1.8.2 Series model](https://www.itl.nist.gov/div898/handbook/apr/section1/apr182.htm), fetched 2026-12-31. Independent series reliability.
- **ISHEAR** [University of Illinois, Introductory Solid Mechanics, Transverse Shear](https://mechref.engr.illinois.edu/sol/transverse.html), fetched 2026-12-31. Shear flow and beam web stress.
- **ISTR** [University of Illinois, Introductory Solid Mechanics, Stress](https://mechref.engr.illinois.edu/sol/stress.html), fetched 2026-12-31. Average normal and shear stress on a resisting section.
- **ITOR** [University of Illinois, Introductory Solid Mechanics, Torsion](https://mechref.engr.illinois.edu/sol/torsion.html), fetched 2026-12-31. Circular shaft twist, shear, principal planes, mechanical power and thin tubes.
- **ITRANS** [University of Illinois, Introductory Solid Mechanics, Stress Transformation](https://mechref.engr.illinois.edu/sol/transformation.html), fetched 2026-12-31. Plane stress, traction, stress rotation, principal values and orientations.
- **IVA** [NIST/SEMATECH e-Handbook of Statistical Methods, 6.3.1 What are Control Charts?](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm), fetched 2026-12-31. Nonrandom patterns inside control limits.
- **IXBAR** [NIST/SEMATECH e-Handbook of Statistical Methods, 6.3.2.1 Shewhart X-bar and R and S Control Charts](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc321.htm), fetched 2026-12-31. Average range method for subgroup mean limits.
- **LSQ** [NIST/SEMATECH e-Handbook of Statistical Methods, 4.4.3.1 Least Squares](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm), fetched 2026-12-31. Residual sums of squares for fitting a calibration.
- **MAT1** [DOE Fundamentals Handbook, Material Science, volume 1, 1017/1-93](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1017-93_VOL1.pdf), fetched 2026-12-31. Ductility, impact energy, corrosion, strain hardening and cold work.
- **MAT2** [DOE Fundamentals Handbook, Material Science, volume 2, 1017/2-93](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1017-93_VOL2.pdf), fetched 2026-12-31. Creep regimes under sustained load.
- **MECH** [DOE Fundamentals Handbook, Mechanical Science, volume 1, 1018/1-93](https://www.osti.gov/servlets/purl/10154822), fetched 2026-12-31. Effect of suction losses on pump inlet head.
- **MGUIDE** [DOE Advanced Manufacturing Office, Premium Efficiency Motor Selection and Application Guide](https://www.energy.gov/sites/prod/files/2014/04/f15/amo_motors_handbook_web.pdf), fetched 2026-12-31. Motor losses and slip speed only.
- **MM104** [Mechanics Map, 14.1 Work, Kinetic Energy, and Potential Energy for Rigid Bodies](https://mechanicsmap.org/websites/14_work_energy_rigid_body/14-1_work_kinetic_and_potential_rigid/work_kinetic_and_potential_energy_rigid_body.html), fetched 2026-12-31. Work and stored energy.
- **MM107** [Mechanics Map, 14.4 Efficiency in Rigid Body Systems](https://mechanicsmap.org/websites/14_work_energy_rigid_body/14-4_efficiency_rigid_body/efficiency_rigid_body.html), fetched 2026-12-31. Power efficiency only, combined with the Illinois rotary power relation.
- **MM114** [Mechanics Map, 16.1 Undamped Free Vibrations](https://mechanicsmap.org/websites/16_one_dof_vibrations/16-1_undamped_free/16-1_undamped_free.html), fetched 2026-12-31. Linear spring torque, natural frequency and amplitude.
- **MM115** [Mechanics Map, 16.2 Viscous Damped Free Vibrations](https://mechanicsmap.org/websites/16_one_dof_vibrations/16-2_viscous_damped_free/16-2_viscous_damped_free.html), fetched 2026-12-31. Viscous forces, critical damping and free decay.
- **MM117** [Mechanics Map, 16.4 Undamped Harmonic Forced Vibrations](https://mechanicsmap.org/websites/16_one_dof_vibrations/16-4_undamped_harmonic/16-4_undamped_harmonic.html), fetched 2026-12-31. Forced resonance.
- **MM20** [Mechanics Map, 3.1 Moment of a Force About a Point (Scalar Calculation)](https://mechanicsmap.org/websites/3_equilibrium_rigid_body/3-1_moment_scalar/moment_scalar.html), fetched 2026-12-31. Force moments and perpendicular lever arms.
- **MM22** [Mechanics Map, 3.3 Couples](https://mechanicsmap.org/websites/3_equilibrium_rigid_body/3-3_couples/couples.html), fetched 2026-12-31. Couple moments.
- **MM25** [Mechanics Map, 3.6 Equilibrium Analysis of a Rigid Body](https://mechanicsmap.org/websites/3_equilibrium_rigid_body/3-6_equilibrium_analysis_rigid_body/equilibrium_analysis_rigid_body.html), fetched 2026-12-31. Simultaneous force and moment balance.
- **MM32** [Mechanics Map, 4.5 Equivalent Point Load via Integration](https://mechanicsmap.org/websites/4_statically_equivalent_systems/4-5_equivalent_point_load_integration/equivalentpointloadint.html), fetched 2026-12-31. Resultant of a line load and moment-based position.
- **MM37** [Mechanics Map, 5.2 Two Force Members](https://mechanicsmap.org/websites/5_structures/5-2_two_force_members/twoforcemembers.html), fetched 2026-12-31. Collinear end forces.
- **MM38** [Mechanics Map, 5.3 Method of Joints](https://mechanicsmap.org/websites/5_structures/5-3_method_of_joints/methodofjoints.html), fetched 2026-12-31. Equilibrium at a pin joint.
- **MM39** [Mechanics Map, 5.4 Method of Sections](https://mechanicsmap.org/websites/5_structures/5-4_method_of_sections/methodofsections.html), fetched 2026-12-31. Equilibrium of a section of a planar truss.
- **MM40** [Mechanics Map, 5.5 Analysis of Frames and Machines](https://mechanicsmap.org/websites/5_structures/5-5_analysis_of_frames_and_machines/analysisofframesandmachines.html), fetched 2026-12-31. Forces at a frame pin.
- **MM53** [Mechanics Map, 7.5 Bearing Friction](https://mechanicsmap.org/websites/7_friction/7-5_bearing_friction/bearingfriction.html), fetched 2026-12-31. Plain journal friction torque.
- **MM55** [Mechanics Map, 7.7 Belt Friction](https://mechanicsmap.org/websites/7_friction/7-7_belt_friction/beltfriction.html), fetched 2026-12-31. Traction, groove angle and drive torque.
- **MM88** [Mechanics Map, 12.1 Fixed Axis Rotation Systems (Scalar)](https://mechanicsmap.org/websites/12_rigid_body_kinematics/12-1_fixed_axis_rotation_scalar/fixed_axis_rotation_scalar.html), fetched 2026-12-31. Angular motion, normal and tangential acceleration.
- **MM90** [Mechanics Map, 12.3 Belt and Gear Driven Systems](https://mechanicsmap.org/websites/12_rigid_body_kinematics/12-3_belt_and_gear_driven_systems/belt_and_gear_driven_systems.html), fetched 2026-12-31. Pulley and gear kinematics.
- **MM92** [Mechanics Map, 12.5 Relative Motion Analysis (Scalar)](https://mechanicsmap.org/websites/12_rigid_body_kinematics/12-5_relative_motion_analysis_scalar/relative_motion_analysis_scalar.html), fetched 2026-12-31. Velocity and acceleration in radial motion.
- **MM94** [Mechanics Map, 12.7 Instantaneous Center of Zero Velocity](https://mechanicsmap.org/websites/12_rigid_body_kinematics/12-7_instantaneous_center_of_zero_velocity/instantaneous_center_of_zero_velocity.html), fetched 2026-12-31. Instantaneous center velocity relations.
- **MM99** [Mechanics Map, 13.2 Fixed Axis Rotation Systems](https://mechanicsmap.org/websites/13_newtons_rigid_body/13-2_fixed_axis_rotation/fixed_axis_rotation.html), fetched 2026-12-31. Fixed-axis torque and unbalance forces.
- **MOTORS** [DOE, Improving Motor and Drive System Performance, A Sourcebook for Industry](https://www1.eere.energy.gov/manufacturing/tech_assistance/pdfs/motor.pdf), fetched 2026-12-31. Synchronous speed, slip, torque, load, phase imbalance and power factor.
- **NASA** [NASA Systems Engineering Handbook, SP-2016-6105 Revision 2](https://www.nasa.gov/wp-content/uploads/2018/09/nasa_systems_engineering_handbook_0.pdf), fetched 2026-12-31. Traceability, validation, verification, acceptance and risk characterization. No project compliance claims.
- **NFRACT** [NASA Fracture Control Implementation Handbook for Spaceflight Hardware, 5010 volume 2 Revision A (2024)](https://standards.nasa.gov/sites/default/files/standards/NASA/REVISION/0/2023-12-14-NASA-HDBK-5010-Vol-2-Rev-Final.pdf), fetched 2026-12-31. Physical crack modes, fatigue range, idealized growth and plane-strain toughness. No acceptance rules.
- **PENNDOT** [Pennsylvania Department of Transportation, Publication 615, Scheduling Manual](https://www.pa.gov/content/dam/copapwp-pagov/en/penndot/documents/public/pubsforms/publications/pub%20615.pdf), fetched 2026-12-31. Free float and forward-pass definitions.
- **PUMP** [DOE, Improving Pumping System Performance, A Sourcebook for Industry, second edition](https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf), fetched 2026-12-31. System layout losses and US fluid horsepower formula.
- **SENS** [DOE Fundamentals Handbook, Instrumentation and Control, volume 1, 1013/1-92](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1013-92-VOL1.pdf), fetched 2026-12-31. Resistance thermometry, thermocouple response and bridge balance.
- **SHAFT** [Penn State, ME 360, n10 Shafts](https://www.me.psu.edu/sommer/me360/n10_shafts.pdf), fetched 2026-12-31. Notch factors, endurance corrections and key geometry. Exclude obsolete design standard, typical values and sample calculations.
- **STAT** [US Government Accountability Office, Schedule Assessment Guide, GAO-16-89G](https://www.gao.gov/assets/gao-16-89g.pdf), fetched 2026-12-31. Free float and the driving path in a simple activity network.
- **TCONV** [NASA Glenn Research Center, Examining Iterative Convergence](https://www.grc.nasa.gov/www/wind/valid/tutorial/iterconv.html), fetched 2026-12-31. Convergence of the output variable being monitored.
- **TENN** [University of Tennessee, Knoxville, Strength and Reliability of Bolted Connections Susceptible to Tearout](https://trace.tennessee.edu/server/api/core/bitstreams/f5d149e5-e464-4521-b7e8-ce9bdafeee9c/content), fetched 2026-12-31. Projected bearing, two-plane tearout and splitting. Exclude code coefficients and empirical study results.

```source-review
[
  {
    "kind": "exam",
    "topic": "US PE Mechanical Machine Design and Materials, English, scope, format and 2027 administration",
    "authority": "https://ncees.org/wp-content/uploads/2025/10/MDM_Oct-2025_CBT32.pdf",
    "crossCheck": "https://ncees.org/wp-content/uploads/2026/11/NCEESExamGuide_November-2026_3.pdf",
    "edition": "Machine Design and Materials outline for October 2025 onward, checked against the November 2026 Examinee Guide",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The outline specifies an October 2025 start without an exact day. The owner directory and the 2027 schedule in the November guide confirm the active track, year-round testing and both unit systems. The California board also schedules continuous PE Mechanical testing for 2027. No replacement outline was identified for the target year. Practice uses shorter single-answer forms and raw scores."
  }
]
```
