"""Fact sheet for the NCCCO (CCO) Rigger Level I and Signalperson written exams.

Every fact up to F223 was read on 2026-12-07 in a primary source listed in sources.md: the CCO Rigger
Reference Manual (RGR RM 06/19, the owner's reprint of ASME B30.10-2014, ASME B30.20-2018,
OSHA 1910.184, OSHA 1926.251, parts of OSHA 1926 Subpart CC and Appendix A, plus the CCO Rigger
Reference Booklet), the CCO Rigger and Signalperson candidate handbooks (rev 01/25), OSHA's own
pages for 1926.1419 and 1926.1421, OSHA's Small Entity Compliance Guide for Subpart CC
(OSHA 3433) and OSHA's Guidance on Safe Sling Use.

Each row: id, segment, type, the fact, source tag, topic (topics.json). Where OSHA and ASME give
different figures for the same thing (hook throat opening, hook twist), the fact names its
source. Figures that the OSHA standard and the newer ASME-based OSHA guidance give differently
(web sling, fiber rope and fiber core temperature limits, the chain temperature at which the
rating drops) are left off the sheet.

Facts F224 and up were added on 2026-12-08 for the practical core of both outlines (hardware use
and inspection, load dynamics, working signal practice). Their sources, read that
day, are in sources.md under "Practical sources".

Tags: RRM = CCO Rigger Reference Manual; SECG = OSHA 3433 Small Entity Compliance Guide;
SSU = OSHA Guidance on Safe Sling Use; RIG CH and SGP CH = the CCO candidate handbooks;
DOE TR244C = Hoisting and Rigging Fundamentals for Riggers and Operators; BNL = Brookhaven National
Laboratory; SLAC = SLAC National Accelerator Laboratory; BTH = below the hook.
"""

_ROWS = [
    # ---- SCP: Scope of the Rigging Activity (Rigger Level I, about 15%) ----
    ("F001", "SCP", "rule", "Under ASME B30.20, the combined weight of the load, the lifting device and the rigging must stay within the capacity of the hoisting equipment.", "RRM ch3 ASME B30.20 20-1.4.2(a)(6)", "load weight"),
    ("F002", "SCP", "number", "The CCO Rigger Reference Booklet lists steel plate 1 inch thick at 40 pounds per square foot.", "RRM ch7 booklet, calculating load weights", "load weight"),
    ("F003", "SCP", "number", "The CCO Rigger Reference Booklet lists reinforced concrete at 150 pounds per cubic foot.", "RRM ch7 booklet, calculating load weights", "load weight"),
    ("F004", "SCP", "number", "The CCO Rigger Reference Booklet lists water at 8.3 pounds per gallon.", "RRM ch7 booklet, calculating load weights", "load weight"),
    ("F005", "SCP", "rule", "In a basket hitch the sling legs must contain or support the load from the sides, above its center of gravity.", "SSU wire rope, alloy chain and synthetic pages, rigging practices", "attachment points and load control"),
    ("F006", "SCP", "role", "When a multiple-leg sling lifts a nonsymmetrical load, a qualified person must analyze the rigging so that no leg is overloaded.", "SSU alloy chain and wire rope pages, sling selection", "attachment points and load control"),
    ("F008", "SCP", "rule", "Center the load in the hook bowl to prevent point loading. ASME B30.10 does not allow a hook to be used in a way that puts a side load, a back load or a tip load on it.", "RRM ch2 ASME B30.10 10-1.11.1(f)", "unsafe rigging practices"),
    ("F009", "SCP", "role", "A below-the-hook lifter may be used for a side pull or to slide a load only when a qualified person specifically authorizes it.", "RRM ch3 ASME B30.20 20-1.4.4(l)", "unsafe rigging practices"),
    ("F010", "SCP", "condition", "Under OSHA's construction crane rules, workers who hook or unhook a load inside the fall zone must use hooks with self-closing latches or their equivalent.", "RRM ch6 OSHA 1926.1425(c)(2)", "unsafe rigging practices"),
    ("F011", "SCP", "rule", "A hook latch only helps hold loose slings while the rigging is slack, so proper hook engagement must still be checked by eye in every case.", "RRM ch2 ASME B30.10 10-1.11.1(i)", "unsafe rigging practices"),
    ("F013", "SCP", "role", "OSHA presumes a power line is energized unless the utility owner or operator confirms it is deenergized and visibly grounded at the worksite.", "RRM ch6 OSHA 1926.1408(e)", "electrical hazards"),
    ("F014", "SCP", "rule", "When precautions against power line encroachment are required, any tag lines used must be non-conductive.", "RRM ch6 OSHA 1926.1408(b)(2)", "electrical hazards"),
    ("F015", "SCP", "condition", "When a crane works close enough to a transmitter or communication tower to pick up an induced charge and the transmitter stays on, the equipment must be electrically grounded and tag lines must be non-conductive.", "RRM ch6 OSHA 1926.1408(f)", "electrical hazards"),
    # added 2026-12-08, quality pass
    ("F224", "SCP", "rule", "The hook is placed directly over the load's center of gravity before the lift, even when that is not the middle of the load.", "SLAC lift requirements 2025, 2.5; DOE TR244C p46; BNL workbook p12, asymmetric loads", "attachment points and load control"),
    ("F229", "SCP", "rule", "After a crane touches a power line, the operator stays in the cab unless fire, explosion or another emergency makes it necessary to leave.", "OSHA 1926.1408(g)(1)(i)(B)", "electrical hazards"),

    # ---- TEC: Technical Knowledge (Rigger Level I, about 13%) ----
    ("F017", "TEC", "rule", "Under OSHA 1910.184, a wire rope sling's markings show the recommended safe working load for the type of hitch, the angle it is based on, and the number of legs if more than one.", "RRM ch4 OSHA 1910.184(f)(1)", "sling identification and proof tests"),
    ("F018", "TEC", "rule", "Under OSHA 1910.184, an alloy steel chain sling's identification states its size, grade, rated capacity and reach.", "RRM ch4 OSHA 1910.184(e)(1)", "sling identification and proof tests"),
    ("F019", "TEC", "rule", "Under OSHA 1910.184, a metal mesh sling's marking states its rated capacity for vertical basket hitch and choker hitch loadings.", "RRM ch4 OSHA 1910.184(g)(1)", "sling identification and proof tests"),
    ("F020", "TEC", "number", "Under OSHA 1926.251, special custom design grabs, hooks and clamps for loads such as modular panels are proof tested to 125 percent of their rated load before use.", "RRM ch5 OSHA 1926.251(a)(4)", "sling identification and proof tests"),
    ("F025", "TEC", "role", "Under ASME B30.20, an Out of Service tag comes off a lifting device only with the approval of the person who placed it or a designated person.", "RRM ch3 ASME B30.20 20-1.4.5(b)", "hook and lifting device rules"),
    ("F026", "TEC", "role", "Under ASME B30.20, the lifting device operator responds only to instructions from designated persons but obeys a stop order from anyone.", "RRM ch3 ASME B30.20 20-1.4.3.2(p)", "hook and lifting device rules"),
    ("F027", "TEC", "number", "When personnel are hoisted, OSHA requires rigging hardware and hooks to support at least five times the maximum intended load without failure.", "RRM ch6 OSHA 1926.1431(g)(3)", "rigging for hoisting personnel"),
    ("F028", "TEC", "number", "Where rotation resistant rope is used to hoist a personnel platform, the slings must support at least ten times the maximum intended load.", "RRM ch6 OSHA 1926.1431(g)(3)", "rigging for hoisting personnel"),
    ("F029", "TEC", "rule", "Hooks that connect the hoist line to a personnel platform must be a type that can be closed and locked, eliminating the throat opening.", "RRM ch6 OSHA 1926.1431(g)(1)(i)", "rigging for hoisting personnel"),
    ("F030", "TEC", "rule", "Bridles and rigging that suspend a personnel platform must not have been used for anything other than hoisting personnel.", "RRM ch6 OSHA 1926.1431(g)(5)", "rigging for hoisting personnel"),
    ("F031", "TEC", "rule", "Eyes in wire rope slings that suspend a personnel platform must be fabricated with thimbles.", "RRM ch6 OSHA 1926.1431(g)(4)", "rigging for hoisting personnel"),
    ("F032", "TEC", "rule", "A shackle used in place of a hook on a personnel platform is an alloy anchor type with a bolt, nut and retaining pin, or a screw pin secured against accidental removal.", "RRM ch6 OSHA 1926.1431(g)(1)(ii)", "rigging for hoisting personnel"),
    # added 2026-12-08, quality pass
    ("F230", "TEC", "rule", "The stated size of a shackle is the diameter of its bow (body), not the diameter of its pin.", "DOE TR244C p22, shackles", "hook and lifting device rules"),
    ("F232", "TEC", "rule", "A swivel hoist ring is marked with the torque its bolt must be tightened to as well as its working load limit.", "SLAC BTH requirements 2025, 2.4.5.2; BNL workbook p27", "hook and lifting device rules"),
    ("F233", "TEC", "rule", "A synthetic web sling's tag gives the rated load for each type of hitch and the type of web material.", "SSU synthetic web page, sling identification; SLAC BTH requirements 2025, 2.3.3.1", "sling identification and proof tests"),

    # ---- INS: Inspection (Rigger Level I, about 30%) ----
    ("F033", "INS", "role", "OSHA 1910.184 has each sling and its fastenings and attachments inspected each day before use by a competent person designated by the employer.", "RRM ch4 OSHA 1910.184(d)", "inspection timing and who inspects"),
    ("F034", "INS", "rule", "OSHA 1926.251 has rigging equipment inspected prior to use on each shift and as necessary during its use.", "RRM ch5 OSHA 1926.251(a)(1)", "inspection timing and who inspects"),
    ("F035", "INS", "number", "Thorough periodic inspections of an alloy steel chain sling in use are never more than 12 months apart.", "RRM ch4 OSHA 1910.184(e)(3)(i)", "inspection timing and who inspects"),
    ("F038", "INS", "role", "Under ASME B30.20, the operator inspects a below-the-hook lifting device before or during every lift.", "RRM ch3 ASME B30.20 20-1.3.2", "inspection timing and who inspects"),
    ("F039", "INS", "number", "OSHA 1910.184 takes a wire rope sling out of service at ten randomly distributed broken wires in one rope lay.", "RRM ch4 OSHA 1910.184(f)(5)(i)", "wire rope sling removal criteria"),
    ("F040", "INS", "number", "OSHA 1910.184 takes a wire rope sling out of service at five broken wires in one strand in one rope lay.", "RRM ch4 OSHA 1910.184(f)(5)(i)", "wire rope sling removal criteria"),
    ("F041", "INS", "number", "OSHA 1910.184 takes a wire rope sling out of service when outside individual wires are worn or scraped by one third of their original diameter.", "RRM ch4 OSHA 1910.184(f)(5)(ii)", "wire rope sling removal criteria"),
    ("F042", "INS", "sign", "Kinking, crushing and bird caging are distortions of the rope structure that take a wire rope sling out of service.", "RRM ch4 OSHA 1910.184(f)(5)(iii)", "wire rope sling removal criteria"),
    ("F043", "INS", "number", "Under OSHA 1926.251, wire rope is not used if the visible broken wires in any length of eight diameters exceed 10 percent of the total number of wires.", "RRM ch5 OSHA 1926.251(c)(4)(iv)", "wire rope sling removal criteria"),
    ("F044", "INS", "rule", "OSHA's sling guidance says not to inspect a wire rope sling by passing bare hands over the rope body.", "SSU wire rope page, personnel cautions", "wire rope sling removal criteria"),
    ("F045", "INS", "sign", "The thorough inspection of an alloy steel chain sling looks for wear, defective welds, deformation and an increase in length.", "RRM ch4 OSHA 1910.184(e)(3)(iii)", "chain sling inspection and removal"),
    ("F046", "INS", "number", "An alloy steel chain sling heated above 1,000 degrees Fahrenheit is permanently removed from service.", "RRM ch4 OSHA 1910.184(e)(6); SSU alloy chain page", "chain sling inspection and removal"),
    ("F047", "INS", "number", "Under OSHA 1910.184, a sling hook is removed from service when it has opened more than 15 percent of the normal throat opening.", "RRM ch4 OSHA 1910.184(e)(9)(ii) and (f)(5)(vi)", "chain sling inspection and removal"),
    ("F048", "INS", "number", "Under OSHA 1910.184, a sling hook twisted more than 10 degrees from the plane of the unbent hook is removed from service.", "RRM ch4 OSHA 1910.184(e)(9)(ii) and (f)(5)(vi)", "chain sling inspection and removal"),
    ("F049", "INS", "rule", "Mechanical coupling links and low carbon steel repair links must not be used to repair broken lengths of alloy steel chain.", "RRM ch4 OSHA 1910.184(e)(7)(ii)", "chain sling inspection and removal"),
    ("F050", "INS", "rule", "A chain sling that has been welded or heat treated in repair is not used again until the sling manufacturer or an equivalent entity has reconditioned and proof tested it.", "RRM ch4 OSHA 1910.184(e)(7)(i)", "chain sling inspection and removal"),
    ("F053", "INS", "sign", "Powdered fiber between the strands takes a natural or synthetic fiber rope sling out of service.", "RRM ch4 OSHA 1910.184(h)(5)(ii)", "synthetic and fiber sling removal criteria"),
    ("F054", "INS", "sign", "A synthetic round sling is removed from service when a hole, tear, cut or snag exposes the core yarn.", "SSU synthetic round slings, removal criteria", "synthetic and fiber sling removal criteria"),
    ("F055", "INS", "rule", "OSHA prohibits the use of repaired or reconditioned fiber rope slings.", "RRM ch4 OSHA 1910.184(h)(6)", "synthetic and fiber sling removal criteria"),
    ("F057", "INS", "rule", "A sling whose identification marking is missing or cannot be read is not used.", "RRM ch4 OSHA 1910.184(c)(14); SSU removal criteria", "synthetic and fiber sling removal criteria"),
    ("F058", "INS", "number", "A metal mesh sling is removed from service when abrasion has reduced the wire diameter by 25 percent.", "RRM ch4 OSHA 1910.184(g)(9)(ii)", "metal mesh sling removal criteria"),
    ("F059", "INS", "number", "A metal mesh sling is removed from service when corrosion has reduced the wire diameter by 15 percent.", "RRM ch4 OSHA 1910.184(g)(9)(ii)", "metal mesh sling removal criteria"),
    ("F063", "INS", "number", "ASME B30.10 has a hook repaired or replaced when distortion has increased the throat opening by 5 percent, not to exceed 1/4 inch.", "RRM ch2 ASME B30.10 10-1.10.6(b)(4)", "hook and lifting device inspection"),
    ("F064", "INS", "number", "ASME B30.10 has a hook repaired or replaced when wear exceeds 10 percent of the original sectional dimension.", "RRM ch2 ASME B30.10 10-1.10.6(b)(2)", "hook and lifting device inspection"),
    ("F065", "INS", "sign", "Under ASME B30.10, any visibly apparent bend or twist from the plane of the unbent hook means the hook is repaired or replaced.", "RRM ch2 ASME B30.10 10-1.10.6(b)(3)", "hook and lifting device inspection"),
    ("F066", "INS", "rule", "If a required hook latch does not work and cannot be repaired at once, ASME B30.10 has the hook moused until the latch is repaired or replaced.", "RRM ch2 ASME B30.10 10-1.10.6(d)", "hook and lifting device inspection"),
    ("F067", "INS", "role", "Under ASME B30.20, a qualified person decides whether signs of damage found on a lifting device are a hazard.", "RRM ch3 ASME B30.20 20-1.3.3", "hook and lifting device inspection"),
    # added 2026-12-08, quality pass
    ("F234", "INS", "number", "A shackle is removed from service when any point on its body or pin has lost 10 percent of its original dimension.", "SLAC BTH requirements 2025, 2.4.1.3; BNL workbook p23; OSHA grant SH-05018-SH8 workbook p48", "hook and lifting device inspection"),
    ("F235", "INS", "sign", "A swivel hoist ring passes inspection only if its bail pivots through 180 degrees and the ring swivels through 360 degrees freely.", "BNL workbook p27; SLAC BTH requirements 2025, 2.4.5.3", "hook and lifting device inspection"),
    ("F236", "INS", "sign", "Red yarns showing at the surface of a synthetic web sling are a built-in warning of wear and take the sling out of service.", "DOE TR244C p11 to 12; BNL workbook p19", "synthetic and fiber sling removal criteria"),

    # ---- EXE: Execution of Rigging Activity (Rigger Level I, about 42%) ----
    ("F069", "EXE", "number", "A choker hitch keeps its full choker rating only when the angle of choke is 120 degrees or more.", "SSU rated loads, all sling pages; tables and figures, Fig. 2", "hitches and angle of choke"),
    ("F070", "EXE", "number", "OSHA's sling guidance rates a choker hitch at 87 percent of its choker capacity when the angle of choke is from 90 to 120 degrees.", "SSU tables and figures, Fig. 2", "hitches and angle of choke"),
    ("F071", "EXE", "number", "OSHA's sling guidance rates a choker hitch at 49 percent of its choker capacity when the angle of choke is under 30 degrees.", "SSU tables and figures, Fig. 2", "hitches and angle of choke"),
    ("F072", "EXE", "rule", "In a choker hitch the choke point sits on the sling body, never on a splice or fitting.", "SSU rigging practices, all sling pages", "hitches and angle of choke"),
    ("F073", "EXE", "definition", "A basket hitch passes the sling under the load with both ends on the hook or a single master link.", "RRM ch4 OSHA 1910.184(b)", "hitches and angle of choke"),
    ("F074", "EXE", "definition", "A choker hitch passes one end of the sling under the load and through the end attachment, handle or eye on the other end.", "RRM ch4 OSHA 1910.184(b)", "hitches and angle of choke"),
    ("F075", "EXE", "rule", "CCO's rigger scoring notes say a sling in a double wrap choke or double wrap basket must not overlap or cross on the bottom of the load.", "RIG CH 01/25 practical outline, scoring considerations", "hitches and angle of choke"),
    ("F076", "EXE", "number", "A sling leg within five degrees of vertical may be treated as a vertical leg.", "RRM ch4 OSHA 1910.184(b) angle of loading", "sling angles and leg loading"),
    ("F077", "EXE", "number", "OSHA's sling guidance says not to use a sling at a horizontal angle below 30 degrees unless the manufacturer or a qualified person recommends it.", "SSU rated loads, all sling pages", "sling angles and leg loading"),
    ("F078", "EXE", "number", "ASME B30.10 limits the included angle between multileg sling legs seated in a hook to 90 degrees unless the hook manufacturer sets another.", "RRM ch2 ASME B30.10 10-1.11.1(d)", "sling angles and leg loading"),
    ("F080", "EXE", "rule", "ASME B30.10 recommends a collector ring such as a link or shackle when more than two sling legs are placed in one hook.", "RRM ch2 ASME B30.10 10-1.11.1(e)", "sling angles and leg loading"),
    ("F081", "EXE", "rule", "For a sling angle that the rated load table does not list, the rating for the next lower listed angle applies unless a qualified person calculates one.", "SSU rated loads, all sling pages", "sling angles and leg loading"),
    ("F082", "EXE", "number", "In the CCO Rigger Reference Booklet tables, a two-leg sling at a 30 degree horizontal angle is rated the same as one vertical leg.", "RRM ch7 booklet, wire rope and synthetic sling capacity tables", "sling angles and leg loading"),
    ("F086", "EXE", "number", "The CCO Rigger Reference Booklet gives a wire rope sling 50 percent strength efficiency at a D/d ratio of 1 to 1.", "RRM ch7 booklet, wire rope sling D/d ratio strength efficiencies", "wire rope sling use"),
    ("F087", "EXE", "number", "The CCO Rigger Reference Booklet gives a wire rope sling full strength efficiency at a D/d ratio of 25 to 1.", "RRM ch7 booklet, wire rope sling D/d ratio strength efficiencies", "wire rope sling use"),
    ("F088", "EXE", "definition", "The D/d ratio is the diameter of the surface the sling bends around divided by the diameter of the rope.", "SSU tables and figures, Fig. 4 to 6", "wire rope sling use"),
    ("F089", "EXE", "number", "An object placed in the eye of a wire rope sling is no wider than one half the length of the eye.", "SSU wire rope page, rigging practices", "wire rope sling use"),
    ("F090", "EXE", "rule", "A wire rope sling made up with wire rope clips is not used in a choker hitch.", "SSU wire rope page, wire rope clips", "wire rope sling use"),
    ("F091", "EXE", "rule", "OSHA 1926.251 does not allow eyes in wire rope slings or bridles to be formed with wire rope clips or knots.", "RRM ch5 OSHA 1926.251(c)(4)(iii)", "wire rope sling use"),
    ("F092", "EXE", "rule", "A chain sling attachment rated lower than the chain limits the whole sling to the rated capacity of its weakest component.", "RRM ch4 OSHA 1910.184(e)(2)(i)", "chain and metal mesh sling use"),
    ("F093", "EXE", "number", "Metal mesh slings that are not impregnated with elastomers keep their full working load limit from minus 20 to plus 550 degrees Fahrenheit.", "RRM ch4 OSHA 1910.184(g)(7)", "chain and metal mesh sling use"),
    ("F095", "EXE", "rule", "Metal mesh slings used in pairs are attached to a spreader beam.", "SSU metal mesh page, rigging practices", "below-the-hook lifting devices"),
    ("F097", "EXE", "rule", "Nylon web slings are not used where fumes, vapors, sprays, mists or liquids of acids or phenolics are present.", "RRM ch4 OSHA 1910.184(i)(6)(i)", "synthetic and fiber sling use"),
    ("F098", "EXE", "rule", "Polyester and polypropylene web slings are not used where fumes, vapors, sprays, mists or liquids of caustics are present.", "RRM ch4 OSHA 1910.184(i)(6)(ii)", "synthetic and fiber sling use"),
    ("F099", "EXE", "rule", "Web slings with aluminum fittings are not used where fumes, vapors, sprays, mists or liquids of caustics are present.", "RRM ch4 OSHA 1910.184(i)(6)(iii)", "synthetic and fiber sling use"),
    ("F100", "EXE", "number", "An object placed in the eye of a synthetic web or round sling is no wider than one third the length of the eye.", "SSU synthetic web and synthetic round pages, rigging practices", "synthetic and fiber sling use"),
    ("F102", "EXE", "rule", "OSHA's sling guidance says synthetic web, synthetic round and fiber rope slings are not used as bridles on suspended personnel platforms.", "SSU synthetic web, synthetic round and fiber rope pages", "synthetic and fiber sling use"),
    ("F105", "EXE", "rule", "When U-bolt wire rope clips form an eye, the U section bears on the dead end of the rope.", "RRM ch5 OSHA 1926.251(c)(5)(i)", "hooks, clips and rigging blocks"),
    ("F106", "EXE", "number", "OSHA 1926.251 Table H-2 calls for three drop-forged U-bolt clips on 1/2 inch improved plow steel rope.", "RRM ch5 OSHA 1926.251 Table H-2", "hooks, clips and rigging blocks"),
    ("F107", "EXE", "rule", "OSHA's sling guidance requires drop-forged steel wire rope clips and does not allow malleable cast iron clips.", "SSU wire rope page, wire rope clips", "hooks, clips and rigging blocks"),
    ("F108", "EXE", "sequence", "Wire rope clips are tightened evenly to the recommended torque before the first load is applied and again after it.", "SSU wire rope page, wire rope clips", "hooks, clips and rigging blocks"),
    ("F109", "EXE", "rule", "A duplex (sister) hook is loaded equally on both sides unless it is specifically designed for single-point loading.", "RRM ch2 ASME B30.10 10-1.11.2(b)", "hooks, clips and rigging blocks"),
    ("F110", "EXE", "rule", "When a device closes the throat opening of a hook, the closing device must not carry the load.", "RRM ch2 ASME B30.10 10-1.11.1(g)", "hooks, clips and rigging blocks"),
    ("F111", "EXE", "number", "The CCO Rigger Reference Booklet gives a block factor of 2.00 when the lines through a block are parallel, a full included angle of 0 degrees.", "RRM ch7 booklet, block and fairlead loading", "hooks, clips and rigging blocks"),
    ("F112", "EXE", "number", "The CCO Rigger Reference Booklet gives a block factor of 1.00 at a full included angle of 120 degrees.", "RRM ch7 booklet, block and fairlead loading", "hooks, clips and rigging blocks"),
    ("F118", "EXE", "rule", "A sheet bend joins two ropes of different diameters, and the larger rope forms the bight.", "RIG CH 01/25 practical outline, Task 4 basic knots", "knots, tag lines and post-lift work"),
    ("F119", "EXE", "rule", "In an inside bowline the free end finishes inside the loop.", "RIG CH 01/25 practical outline, Task 4 basic knots", "knots, tag lines and post-lift work"),
    ("F121", "EXE", "rule", "A finished square (reef) knot has both free ends on the same side.", "RIG CH 01/25 practical outline, Task 4 basic knots", "knots, tag lines and post-lift work"),
    ("F122", "EXE", "rule", "A sling is not pulled from under a load while the load is resting on the sling.", "RRM ch4 OSHA 1910.184(c)(12)", "knots, tag lines and post-lift work"),
    # added 2026-12-08, quality pass
    ("F239", "EXE", "number", "A screw pin or bolt type shackle pulled sideways at 90 degrees to its normal line keeps only 50 percent of its rated load.", "BNL workbook p23, side loading table; NAVFAC P-307 (2003) 14.8.3", "shackles, eyebolts and hardware"),
    ("F240", "EXE", "number", "A shackle holding two sling legs keeps its rated load only while the included angle between the legs is 120 degrees or less.", "BNL workbook p23, shackles", "shackles, eyebolts and hardware"),
    ("F241", "EXE", "condition", "A screw pin shackle is not used where the line or load can roll the pin, because the pin can unscrew.", "DOE TR244C p23, shackle operating guidelines", "shackles, eyebolts and hardware"),
    ("F242", "EXE", "rule", "When a shackle gathers sling eyes on a hook, the shackle pin sits on the hook and the sling eyes sit in the bow.", "DOE TR244C p23 and p28", "shackles, eyebolts and hardware"),
    ("F243", "EXE", "condition", "An eyebolt without a shoulder is used only for a vertical pull.", "BNL workbook p25; DOE TR244C p24", "shackles, eyebolts and hardware"),
    ("F244", "EXE", "rule", "An angled pull on a shouldered eyebolt must be in line with the plane of the eye, never across it.", "BNL workbook p25; DOE TR244C p26; NAVFAC P-307 (2003) 14.8.4", "shackles, eyebolts and hardware"),
    ("F245", "EXE", "number", "An eyebolt screwed into a tapped hole in steel needs thread engagement of at least one and a half times its diameter.", "DOE TR244C p25; NAVFAC P-307 (2003) 14.8.4", "shackles, eyebolts and hardware"),
    ("F246", "EXE", "condition", "A swivel hoist ring keeps its full rated load when pulled at an angle, while a shouldered eyebolt loses capacity.", "BNL workbook p24 and p27; NAVFAC P-307 (2003) 14.8.8", "shackles, eyebolts and hardware"),
    ("F247", "EXE", "rule", "A turnbuckle is used only for a straight, in-line pull.", "BNL workbook p28; NAVFAC P-307 (2003) 14.8.6", "shackles, eyebolts and hardware"),
    ("F248", "EXE", "rule", "A lever hoist is loaded only when its chain and both hooks can form a straight line from hook to hook.", "OSHA Alliance Safety Sheet 13, lever hoists; DOE TR244C p69", "shackles, eyebolts and hardware"),
    ("F249", "EXE", "condition", "On a rigid load lifted with a four-leg bridle, two legs can carry nearly all the weight while the other two only balance it.", "DOE TR244C p52, bridle hitches", "sling angles and leg loading"),
    ("F252", "EXE", "rule", "A spreader beam on a long load keeps the sling angle from getting too low and keeps the slings from crushing the load.", "DOE TR244C p20; Navy Steelworker manual, spreader bars (tpub steelworker2/67)", "below-the-hook lifting devices"),
    ("F255", "EXE", "condition", "A clove hitch on a round object can work loose when the line goes slack, so its end is finished with a half hitch.", "Navy training manual NAVEDTRA 14251, clove hitch (tpub 14251/126)", "knots, tag lines and post-lift work"),

    # ---- HND: Hand Signals (Signalperson, about 31%) ----
    ("F126", "HND", "sign", "The hoist signal is the upper arm out to the side, forearm and index finger pointing straight up, with the hand and finger making small circles.", "RRM OSHA 1926 Subpart CC Appendix A, Hoist", "hoist and boom signals"),
    ("F127", "HND", "sign", "The lower signal is the arm and index finger pointing down, with the hand and finger making small circles.", "RRM OSHA 1926 Subpart CC Appendix A, Lower", "hoist and boom signals"),
    ("F128", "HND", "sign", "The use main hoist signal is a hand tapping the top of the head, followed by the regular signal for the action wanted.", "RRM OSHA 1926 Subpart CC Appendix A, Use Main Hoist", "hoist and boom signals"),
    ("F129", "HND", "sign", "The use auxiliary hoist (whipline) signal is the arm bent with the forearm vertical while the other hand taps the elbow, followed by the regular signal.", "RRM OSHA 1926 Subpart CC Appendix A, Use Auxiliary Hoist", "hoist and boom signals"),
    ("F130", "HND", "sign", "The boom up signal is the arm extended horizontally to the side with the thumb pointing up and the other fingers closed.", "RRM OSHA 1926 Subpart CC Appendix A, Boom Up", "hoist and boom signals"),
    ("F131", "HND", "sign", "The boom down signal is the arm extended horizontally to the side with the thumb pointing down and the other fingers closed.", "RRM OSHA 1926 Subpart CC Appendix A, Boom Down", "hoist and boom signals"),
    ("F132", "HND", "sign", "For boom down and raise the load, the arm is out to the side with the thumb pointing down while the fingers open and close for as long as load movement is wanted.", "RRM OSHA 1926 Subpart CC Appendix A, Boom Down and Raise the Load", "hoist and boom signals"),
    ("F133", "HND", "sign", "For boom up and lower the load, the arm is out to the side with the thumb pointing up while the fingers open and close for as long as load movement is wanted.", "RRM OSHA 1926 Subpart CC Appendix A, Boom Up and Lower the Load", "hoist and boom signals"),
    ("F134", "HND", "sign", "The swing signal is the arm extended horizontally with the index finger pointing in the direction the boom is to swing.", "RRM OSHA 1926 Subpart CC Appendix A, Swing", "swing, travel and telescope signals"),
    ("F135", "HND", "sign", "The travel or tower travel signal is the arm pushed out and back horizontally with all fingers pointing up, in the direction of travel.", "RRM OSHA 1926 Subpart CC Appendix A, Travel/Tower Travel", "swing, travel and telescope signals"),
    ("F136", "HND", "sign", "The trolley travel signal is the palm up, fingers closed and thumb pointing the way the trolley is to go, with the hand jerked in that direction.", "RRM OSHA 1926 Subpart CC Appendix A, Trolley Travel", "swing, travel and telescope signals"),
    ("F137", "HND", "sign", "The two-handed telescope out signal is both hands in front at waist level with the thumbs pointing outward and the other fingers closed.", "RRM OSHA 1926 Subpart CC Appendix A, Telescope Out", "swing, travel and telescope signals"),
    ("F138", "HND", "sign", "The two-handed telescope in signal is both hands in front at waist level with the thumbs pointing at each other and the other fingers closed.", "RRM OSHA 1926 Subpart CC Appendix A, Telescope In", "swing, travel and telescope signals"),
    ("F139", "HND", "sign", "The one-handed telescope out signal is one fist in front of the chest with the thumb tapping the chest.", "RRM Appendix A page, Telescope Out one-handed (ASME B30.5)", "swing, travel and telescope signals"),
    ("F140", "HND", "sign", "The one-handed telescope in signal is one fist in front of the chest with the thumb pointing outward and the heel of the fist tapping the chest.", "RRM Appendix A page, Telescope In one-handed (ASME B30.5)", "swing, travel and telescope signals"),
    ("F141", "HND", "sign", "For crawler crane travel with both tracks, the fists rotate around each other in front of the body, away from the body for forward and toward the body for backward.", "RRM OSHA 1926 Subpart CC Appendix A, Crawler Crane Travel Both Tracks", "swing, travel and telescope signals"),
    ("F142", "HND", "sign", "For crawler crane travel on one track, a raised fist shows the track to lock while the other fist rotates in the direction the other track is to travel.", "RRM OSHA 1926 Subpart CC Appendix A, Crawler Crane Travel One Track", "swing, travel and telescope signals"),
    ("F143", "HND", "sign", "The stop signal is one arm extended horizontally to the side, palm down, swung back and forth.", "RRM OSHA 1926 Subpart CC Appendix A, Stop", "stop, slow and hold signals"),
    ("F144", "HND", "sign", "The emergency stop signal is both arms extended horizontally to the side, palms down, swung back and forth.", "RRM OSHA 1926 Subpart CC Appendix A, Emergency Stop", "stop, slow and hold signals"),
    ("F145", "HND", "sign", "The dog everything signal is the hands held together at waist level.", "RRM OSHA 1926 Subpart CC Appendix A, Dog Everything", "stop, slow and hold signals"),
    ("F146", "HND", "sign", "The move slowly signal is a hand held in front of the hand that is giving the action signal.", "RRM OSHA 1926 Subpart CC Appendix A, Move Slowly", "stop, slow and hold signals"),
    ("F147", "HND", "rule", "CCO's signalperson instructions allow only one hand signal at a time, except when a move slowly command is added.", "SGP CH 01/25 practical examination, candidate instructions", "stop, slow and hold signals"),
    ("F148", "HND", "rule", "OSHA requires the Standard Method for hand signals unless it is infeasible or does not cover the operation or attachment.", "OSHA 1926.1419(c); SECG signals", "hand signal practice"),
    ("F149", "HND", "role", "Before non-standard hand signals are used, the signal person, the operator and the lift director, where there is one, must contact each other and agree on them.", "OSHA 1926.1419(c)(2); SECG signals", "hand signal practice"),
    ("F150", "HND", "rule", "Hand signal charts are posted on the equipment or conspicuously in the vicinity of the hoisting operation.", "SECG signals, hand signals (OSHA 1926.1422)", "hand signal practice"),
    ("F151", "HND", "rule", "Every direction a signal person gives is given from the operator's direction perspective.", "OSHA 1926.1419(k); SECG signals", "hand signal practice"),
    # added 2026-12-08, quality pass
    ("F259", "HND", "sequence", "A signal person ends one motion with a distinct stop signal before signaling the next motion.", "DOE TR244C p64, tips when using hand signals", "hand signal practice"),
    ("F261", "HND", "sequence", "As soon as the load is fully suspended, the signaler stops the hoist so that load balance and the brake can be checked.", "NAVFAC P-307 (2003) 10.13; DOE TR244C p47; SLAC lift requirements 2025, 2.5", "hand signal practice"),

    # ---- VOC: Voice Communication (Signalperson, about 17%) ----
    ("F154", "VOC", "sequence", "Each voice signal has three elements in this order: function and direction, then distance or speed or both, then function and stop.", "OSHA 1926.1421(b)", "voice signal elements and agreement"),
    ("F155", "VOC", "role", "Before operations begin, the operator, the signal person and the lift director, if there is one, contact each other and agree on the voice signals.", "OSHA 1926.1421(a); SECG voice signals", "voice signal elements and agreement"),
    ("F156", "VOC", "condition", "Agreed voice signals need to be discussed again only when a worker is added or substituted, there is confusion about them, or a signal is to be changed.", "OSHA 1926.1421(a)", "voice signal elements and agreement"),
    ("F159", "VOC", "rule", "Devices that transmit signals are tested on site before operations begin to make sure transmission is effective, clear and reliable.", "SECG signals, voice signals (OSHA 1926.1420)", "radios and other signal devices"),
    ("F160", "VOC", "rule", "Electronic signal transmission goes through a dedicated channel.", "SECG signals, voice signals (OSHA 1926.1420)", "radios and other signal devices"),
    ("F161", "VOC", "condition", "Multiple cranes or derricks and one or more signal persons may share a dedicated channel in order to coordinate operations.", "SECG signals, voice signals (OSHA 1926.1420)", "radios and other signal devices"),
    ("F162", "VOC", "rule", "The operator receives electronically transmitted signals through a hands-free system.", "SECG signals, voice signals (OSHA 1926.1420)", "radios and other signal devices"),
    ("F163", "VOC", "condition", "A crane operator may use a cell phone while operating only when it is used for signal communications.", "SECG operation, operator attention (OSHA 1926.1417)", "radios and other signal devices"),
    ("F165", "VOC", "condition", "A new kind of signal may be used when the employer shows it communicates at least as effectively as voice, audible or Standard Method hand signals, or it meets a national consensus standard that does.", "OSHA 1926.1419(d); SECG new signals", "radios and other signal devices"),
    ("F167", "VOC", "sequence", "When the operator needs to raise a safety problem with the signal person, the operator safely stops, and work does not resume until the two agree the problem is resolved.", "OSHA 1926.1419(g)", "lost or unclear communication"),
    ("F168", "VOC", "rule", "Employees being hoisted in a personnel platform stay in direct communication with the signal person, where one is used, or with the operator.", "SECG hoisting personnel, work practices (OSHA 1926.1431)", "lost or unclear communication"),
    # added 2026-12-08, quality pass

    # ---- CRN: Basic Knowledge of Crane Operations (Signalperson, about 24%) ----
    ("F169", "CRN", "definition", "In OSHA's crane rules the load includes the load-attaching equipment, such as the load block, ropes, slings and shackles.", "RRM ch6 OSHA 1926.1401 definitions, Load", "crane terms"),
    ("F170", "CRN", "definition", "The upperworks is the revolving frame that carries the operating machinery and the operator's cab, with the boom mounted on the front.", "RRM ch6 OSHA 1926.1401 definitions, Upperworks", "crane terms"),
    ("F171", "CRN", "definition", "A tower crane's working boom is called a jib and is held in an elevated position by a vertical mast or tower.", "RRM ch6 OSHA 1926.1401 definitions, Tower crane", "crane terms"),
    ("F172", "CRN", "definition", "Free fall of the load line means that only the brake regulates the descent of the load line.", "RRM ch6 OSHA 1926.1401 definitions, Free fall", "crane terms"),
    ("F173", "CRN", "definition", "Blocking, also called cribbing, is wood or other material that supports equipment and spreads loads to the ground, as under outrigger floats.", "RRM ch6 OSHA 1926.1401 definitions, Blocking", "crane terms"),
    ("F175", "CRN", "definition", "Two blocking is the uppermost component on the hoist line, such as the load block or overhaul ball, coming in contact with the boom tip or fixed upper block.", "RRM ch6 OSHA 1926.1401 definitions, Two blocking", "two-blocking, side loading and line pull"),
    ("F176", "CRN", "sign", "Two blocking binds the system, and continued application of power can cause the hoist rope or another component to fail.", "RRM ch6 OSHA 1926.1401 definitions, Two blocking", "two-blocking, side loading and line pull"),
    ("F177", "CRN", "rule", "A crane must not be used to drag or pull loads sideways.", "SECG operation, sideloading prohibited (OSHA 1926.1417)", "two-blocking, side loading and line pull"),
    ("F178", "CRN", "number", "The operator tests the brakes each time a load of 90 percent or more of the maximum line pull is handled, by lifting it a few inches and applying the brakes.", "SECG operation, brake test (OSHA 1926.1417)", "two-blocking, side loading and line pull"),
    ("F179", "CRN", "number", "Neither the load nor the boom is lowered past the point where fewer than two full wraps of rope remain on its drum.", "SECG operation, protection against rope detachment (OSHA 1926.1417)", "two-blocking, side loading and line pull"),
    ("F180", "CRN", "definition", "Rated capacity is the maximum working load the manufacturer permits under specified working conditions such as configuration, radius and boom length.", "RRM ch6 OSHA 1926.1401 definitions, Rated capacity", "rated capacity and load weight"),
    ("F181", "CRN", "rule", "A safety factor the manufacturer builds into a load chart is not to be treated as extra capacity.", "SECG operation, compliance with rated capacity", "rated capacity and load weight"),
    ("F182", "CRN", "rule", "The longer the radius at which a lift is made, the less weight the crane can lift.", "SECG operation, compliance with rated capacity", "rated capacity and load weight"),
    ("F183", "CRN", "role", "Under ASME B30.5, the lift director tells the crane operator the weight of the loads to be lifted and gets the operator's verification that it is within the crane's rated capacity.", "RRM ch1 ASME B30.5 5-3.1.3.2.2(l) and (m)", "rated capacity and load weight"),
    ("F185", "CRN", "definition", "The fall zone is the area where suspended materials could foreseeably fall in an accident, and it is not limited to the area directly beneath the load.", "RRM ch6 OSHA 1926.1401 definitions, Fall zone", "fall zone and keeping clear"),
    ("F186", "CRN", "condition", "While the operator is not moving a suspended load, the only workers allowed in the fall zone are those hooking, unhooking or guiding the load, making its initial attachment to a structure, or operating a concrete hopper or bucket.", "RRM ch6 OSHA 1926.1425(b)", "fall zone and keeping clear"),
    ("F187", "CRN", "rule", "When a load is being landed, only the employees needed to receive it are permitted in the fall zone.", "RRM ch6 OSHA 1926.1425(d)", "fall zone and keeping clear"),
    ("F189", "CRN", "role", "When workers are in the fall zone to hook, unhook or guide a load, the materials must be rigged by a qualified rigger.", "RRM ch6 OSHA 1926.1425(c)(3)", "fall zone and keeping clear"),
    ("F190", "CRN", "rule", "Load line free fall is prohibited when an employee is directly under the load.", "RRM ch6 OSHA 1926.1425 note", "fall zone and keeping clear"),
    # added 2026-12-08, quality pass
    ("F268", "CRN", "condition", "As a heavy load leaves the ground, the boom deflects and the load radius increases.", "Navy Equipment Operator Basic, safe lifting 13 (tpub eqopbas/155)", "rated capacity and load weight"),
    ("F269", "CRN", "number", "A mobile crane's load radius is measured from the center of rotation to the center of the hook with the load suspended.", "Navy Equipment Operator Basic (tpub eqopbas/139)", "crane terms"),
    ("F270", "CRN", "condition", "Swinging a load from one quadrant to another, such as from over the rear to over the side, can change the crane's capacity at the same radius.", "Navy Equipment Operator Basic (tpub eqopbas/139, 149 and 154)", "rated capacity and load weight"),
    ("F271", "CRN", "condition", "Load chart capacities assume a freely suspended load, so they do not apply to a load that is frozen down or stuck to the ground.", "Army TM 5-3810-307-10 p2-7", "rated capacity and load weight"),
    ("F273", "CRN", "condition", "Swinging a suspended load too fast carries it outward and increases its radius.", "OSHA 1926.1417(v); Army TM 5-3810-307-10 p2-7; Navy Equipment Operator Basic (tpub eqopbas/155)", "two-blocking, side loading and line pull"),

    # ---- SIT: Situational Awareness, Site-Specific Considerations (Signalperson, about 15%) ----
    ("F192", "SIT", "condition", "A signal person must be provided when the point of operation, meaning the load's travel path or the area where it is placed, is not in full view of the operator.", "OSHA 1926.1419(a)(1); SECG signals", "when a signal person is needed"),
    ("F193", "SIT", "condition", "A signal person must be provided when the equipment is traveling and the operator's view in the direction of travel is obstructed.", "OSHA 1926.1419(a)(2); SECG signals", "when a signal person is needed"),
    ("F194", "SIT", "role", "Either the operator or the person handling the load can decide that site-specific safety concerns make a signal person necessary.", "OSHA 1926.1419(a)(3); SECG signals", "when a signal person is needed"),
    ("F195", "SIT", "role", "Under ASME B30.5, the lift director appoints the signalperson and tells the crane operator who it is.", "RRM ch1 ASME B30.5 5-3.1.3.2.2(g)", "when a signal person is needed"),
    ("F196", "SIT", "rule", "Only one person at a time may give signals to a crane or derrick, apart from a stop or emergency stop signal.", "OSHA 1926.1419(h) and (j); SECG signals", "who may signal and stop signals"),
    ("F197", "SIT", "role", "Anyone who becomes aware of a safety problem must alert the operator or signal person by giving the stop or emergency stop signal.", "OSHA 1926.1419(j)", "who may signal and stop signals"),
    ("F198", "SIT", "rule", "A signal person working with more than one crane identifies the crane each signal is for before giving the signal, or uses an equally effective way of identifying it.", "OSHA 1926.1419(m)", "who may signal and stop signals"),
    ("F199", "SIT", "role", "A dedicated spotter for power lines has the sole responsibility of watching the separation between the line and the equipment, load line and load.", "RRM ch6 OSHA 1926.1401 definitions, Dedicated spotter", "who may signal and stop signals"),
    ("F200", "SIT", "sequence", "Before going to a place in the swing radius hazard area that is out of the operator's view, the employee makes sure the operator has been told.", "RRM ch6 OSHA 1926.1424(a)(3)(i)", "swing radius and work area control"),
    ("F201", "SIT", "rule", "An operator who knows a worker went into the swing radius hazard area does not rotate the superstructure until told, by a pre-arranged system of communication, that the worker is in a safe position.", "RRM ch6 OSHA 1926.1424(a)(3)(ii)", "swing radius and work area control"),
    ("F202", "SIT", "rule", "The boundaries of swing radius hazard areas are marked with control lines, warning lines, railings or similar barriers. If the employer demonstrates ground and equipment barriers are infeasible, use warning signs, high-visibility markings on equipment and employee training.", "RRM ch6 OSHA 1926.1424(a)(2)(ii)", "swing radius and work area control"),
    ("F204", "SIT", "role", "An operator who has a safety concern may stop and refuse to handle loads until a qualified person has determined that safety is assured.", "SECG authority to stop operation (OSHA 1926.1418)", "weather, authority to stop and multiple cranes"),
    ("F206", "SIT", "role", "A lift in which more than one crane supports the load is planned by a qualified person.", "RRM ch6 OSHA 1926.1432(a)(1)", "weather, authority to stop and multiple cranes"),
    ("F208", "SIT", "sequence", "Before a multiple-crane lift, the lift director reviews the plan in a meeting with all workers who will be involved.", "RRM ch6 OSHA 1926.1432(b)(2)", "weather, authority to stop and multiple cranes"),
    ("F223", "SIT", "role", "When wind at the personnel platform exceeds 20 mph, a qualified person must determine whether it is safe to lift personnel.", "SECG hoisting personnel, work practices (OSHA 1926.1431)", "weather, authority to stop and multiple cranes"),
    # added 2026-12-08, quality pass

    # ---- STD: Safety Standards and Regulations (Signalperson, about 13%) ----
    ("F209", "STD", "rule", "OSHA requires a signal person to show qualification through an oral or written test and also through a practical test.", "SECG signal person qualifications (OSHA 1926.1428); OSHA signal person fact sheet", "signal person qualification"),
    ("F210", "STD", "condition", "A signal person assessment made by an employer's own qualified evaluator may not be relied on by other employers.", "OSHA signal person qualification fact sheet (OSHA 1926.1428)", "signal person qualification"),
    ("F211", "STD", "rule", "The documentation of a signal person's qualification names each type of signaling, such as hand signals or radio signals, that the person is qualified for.", "SECG signal person qualifications (OSHA 1926.1428)", "signal person qualification"),
    ("F213", "STD", "number", "OSHA's power line precautions apply when any part of the equipment, load line or load could come closer than 20 feet to a line of up to 350 kV.", "RRM ch6 OSHA 1926.1408(a)(2)", "power line clearances"),
    ("F214", "STD", "number", "OSHA Table A sets a minimum clearance of 10 feet from power lines of up to 50 kV.", "RRM ch6 OSHA 1926.1408 Table A", "power line clearances"),
    ("F215", "STD", "number", "OSHA Table A sets a minimum clearance of 15 feet from power lines over 50 kV and up to 200 kV.", "RRM ch6 OSHA 1926.1408 Table A", "power line clearances"),
    ("F217", "STD", "number", "Hoisting personnel within 20 feet of a power line of up to 350 kV is prohibited, except for power transmission and distribution work.", "SECG hoisting personnel near power lines (OSHA 1926.1431)", "power line clearances"),
    ("F218", "STD", "number", "With a suspended personnel platform, the total load must stay within 50 percent of the crane's rated capacity for the radius and configuration.", "RRM ch6 OSHA 1926.1431(d)(1)", "personnel platforms"),
    ("F219", "STD", "number", "A crane hoisting personnel must be uniformly level, within one percent of level grade.", "RRM ch6 OSHA 1926.1431(c)(1)", "personnel platforms"),
    ("F220", "STD", "sequence", "A trial lift with the unoccupied personnel platform, loaded at least to the anticipated lift weight, is made immediately before each shift in which personnel will be hoisted.", "RRM ch6 OSHA 1926.1431(h)(1) and (2)", "personnel platforms"),
    ("F221", "STD", "number", "A personnel platform and its rigging are proof tested to 125 percent of the platform's rated capacity at each jobsite before employees are hoisted.", "RRM ch6 OSHA 1926.1431(j)(1)", "personnel platforms"),
    ("F222", "STD", "number", "In the personnel platform proof test, the platform is held suspended for at least five minutes with the test load evenly distributed.", "RRM ch6 OSHA 1926.1431(j)(2)", "personnel platforms"),
]

FACTS = [r[:5] for r in _ROWS]
TOPICS = {r[0]: r[5] for r in _ROWS}
