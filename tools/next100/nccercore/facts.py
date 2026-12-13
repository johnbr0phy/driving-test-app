# Fact sheet for nccercore (NCCER Core, 6th edition). Written 2026-12-13 from the sources in
# sources.md. Fields: id, segment, type, fact, source tag. No question is written before the
# fact gate has passed this sheet.

S2202 = "OSHA 2202 Construction Industry Digest, "
S3080 = "OSHA 3080 Hand and Power Tools, "
S2236 = "OSHA 2236 Materials Handling and Storage, "
TM867 = "War Dept TM 9-867 Maintenance and Care of Hand Tools, "
N256 = "NAVEDTRA 14256 Tools and Their Uses, "
N040 = "NAVEDTRA 14040 Blueprint Reading and Sketching, "
D1 = "BCcampus Trades Access D-1 Solve Trades Mathematical Problems, "
D3 = "BCcampus Trades Access D-3 Read Drawings and Specifications, "
D6 = "BCcampus Trades Access D-6 Plan Projects, "
B2 = "BCcampus Trades Access B-2 Expectations of Employers and Employees, "
B3 = "BCcampus Trades Access B-3 Use Interpersonal Communication Skills, "
DOL = "US DOL ODEP Skills to Pay the Bills, "
CRSIG = "OSHA 29 CFR 1926 Subpart CC crane signals, general requirements, "
CRVOX = "OSHA 29 CFR 1926 Subpart CC crane voice signals, "
CRHND = "OSHA 29 CFR 1926 Subpart CC Appendix A standard hand signals, "
OSHAW = "OSHA Know Your Rights (workers page), "
OSHAR = "OSHA Workers' Right to Refuse Dangerous Work, "
FS23 = "US DOL WHD Fact Sheet 23 Overtime Pay Requirements of the FLSA, "
I9S1 = "USCIS I-9 Central, Completing Section 1, "
I9S2 = "USCIS Handbook for Employers M-274, 4.0 Completing Section 2, "

FACTS = [
    # ---- Basic Safety (00101) ----
    ("F001", "SAF", "number", "A portable ladder used to reach an upper landing must extend at least 3 feet above that landing, unless it is secured and has a grab rail.", S2202 + "Ladders"),
    ("F002", "SAF", "number", "A portable ladder that leans against a support is set with its foot out from the support by about one quarter of the ladder's working length.", S2202 + "Ladders"),
    ("F003", "SAF", "number", "A stairway or ladder is needed at a break in elevation of 19 inches or more when there is no ramp, runway, embankment or personnel hoist.", S2202 + "Stairs"),
    ("F004", "SAF", "condition", "A stairway with four or more risers, or one that rises more than 30 inches, whichever is less, needs at least one handrail.", S2202 + "Stairs"),
    ("F005", "SAF", "number", "In general construction work, a guardrail, safety net or personal fall arrest system is required where a worker could fall 6 feet or more.", S2202 + "Fall Protection"),
    ("F006", "SAF", "number", "The top edge of a guardrail is about 42 inches above the walking level, plus or minus 3 inches.", S2202 + "Guardrails"),
    ("F008", "SAF", "number", "An anchorage for a personal fall arrest system must support at least 5,000 pounds for each worker attached, or keep a safety factor of at least two.", S2202 + "Fall Protection"),
    ("F010", "SAF", "number", "On a scaffold, guardrails or a personal fall arrest system are required when the worker is more than 10 feet above a lower level.", S2202 + "Scaffolds"),
    ("F013", "SAF", "condition", "Workers in an excavation must be protected from cave-ins unless it is cut in stable rock, or it is less than 5 feet deep and shows no sign of a possible cave-in.", S2202 + "Excavating and Trenching"),
    ("F014", "SAF", "number", "A trench 4 feet or more deep needs a stairway, ladder or ramp placed so that no worker travels more than 25 feet sideways to reach it.", S2202 + "Excavating and Trenching"),
    ("F015", "SAF", "number", "Excavated soil and equipment are kept at least 2 feet back from the edge of an excavation.", S2202 + "Excavating and Trenching"),
    ("F017", "SAF", "number", "Compressed air used for cleaning must be reduced to less than 30 psi.", S2202 + "Compressed Air"),
    ("F018", "SAF", "rule", "Compressed gas cylinders are kept upright at all times, except for the short time they are being hoisted or carried.", S2202 + "Gas Welding and Cutting"),
    ("F019", "SAF", "rule", "Valve protection caps stay in place on compressed gas cylinders while the cylinders are moved or stored.", S2202 + "Gas Welding and Cutting"),
    ("F020", "SAF", "number", "The permitted noise exposure is 90 dBA for an 8-hour day, and the permitted time falls to 4 hours at 95 dBA.", S2202 + "Noise"),
    ("F022", "SAF", "number", "Portable lighting used in wet or conductive locations is limited to 12 volts unless it is protected by a ground-fault circuit interrupter.", S2202 + "Electrical"),
    ("F023", "SAF", "number", "No more than 25 gallons of flammable liquid may be stored in a room outside an approved storage cabinet.", S2202 + "Flammable and Combustible Liquids"),
    ("F025", "SAF", "number", "Material dropped more than 20 feet to a point outside the building must go down an enclosed chute.", S2202 + "Disposal Chutes"),

    # ---- Introduction to Construction Math (00102) ----
    ("F030", "MTH", "sequence", "The order of operations is brackets first, then exponents, then multiplication and division from left to right, then addition and subtraction from left to right.", D1 + "Order of operations"),
    ("F031", "MTH", "rule", "A number written directly in front of a bracket, with no sign between them, multiplies what is inside the bracket.", D1 + "Order of operations"),
    ("F033", "MTH", "rule", "In a calculation with several steps, round only after all the calculations are complete.", D1 + "Rounding"),
    ("F035", "MTH", "rule", "When decimals are multiplied, the product has as many decimal places as the factors have together.", D1 + "Decimals"),
    ("F036", "MTH", "rule", "To divide by a decimal, multiply both the divisor and the dividend by the same power of ten so that the divisor becomes a whole number.", D1 + "Decimals"),
    ("F037", "MTH", "definition", "In a division, the dividend is the number being divided, the divisor is the number it is divided by, and the quotient is the answer.", D1 + "Whole numbers"),
    ("F038", "MTH", "definition", "An improper fraction has a numerator equal to or larger than its denominator, so its value is one or more.", D1 + "Fractions"),
    ("F039", "MTH", "rule", "To change a mixed number to an improper fraction, multiply the whole number by the denominator, add the numerator and keep the denominator.", D1 + "Fractions"),
    ("F040", "MTH", "rule", "To add fractions with different denominators, rewrite them with the lowest common denominator, then add only the numerators.", D1 + "Fractions"),
    ("F041", "MTH", "rule", "To multiply fractions, multiply the numerators together and the denominators together; no common denominator is needed.", D1 + "Fractions"),
    ("F042", "MTH", "rule", "To divide by a fraction, change the division to multiplication and replace the second fraction with its reciprocal.", D1 + "Fractions"),
    ("F043", "MTH", "rule", "To subtract mixed numbers when the fraction being taken away is the larger one, borrow 1 from the whole number and add it to the fraction as denominator over denominator.", D1 + "Fractions"),
    ("F045", "MTH", "rule", "To change a fraction to a decimal, divide the numerator by the denominator.", D1 + "Fractions and decimals"),
    ("F046", "MTH", "rule", "To change a decimal to a fraction, write its digits over a power of ten with as many zeros as the decimal has places, then reduce.", D1 + "Fractions and decimals"),
    ("F047", "MTH", "rule", "To change a percent to a decimal, move the decimal point two places to the left; to change a decimal to a percent, move it two places to the right.", D1 + "Percent"),
    ("F048", "MTH", "rule", "To change a fraction to a percent, multiply the numerator by 100 and divide by the denominator.", D1 + "Percent"),
    ("F050", "MTH", "rule", "A price after a discount is the original price multiplied by 100 percent minus the discount percent.", D1 + "Percent"),
    ("F051", "MTH", "rule", "In a proportion a over b equals c over d, cross multiplying gives a times d equals b times c.", D1 + "Ratio and proportion"),
    ("F053", "MTH", "rule", "Similar triangles have equal matching angles, and their matching sides are in the same proportion.", D1 + "Ratio and proportion"),
    ("F054", "MTH", "number", "The metric prefix kilo means 1000, centi means one hundredth and milli means one thousandth.", D1 + "Metric prefixes"),
    ("F056", "MTH", "rule", "To convert a measurement from a larger unit to a smaller unit, multiply by the conversion factor; from a smaller unit to a larger one, divide.", D1 + "Metric conversions"),
    ("F057", "MTH", "number", "One inch equals 25.4 millimetres, which is 2.54 centimetres.", D1 + "Imperial to metric table"),
    ("F058", "MTH", "number", "One foot is about 0.305 metre, and one metre is about 3.28 feet.", D1 + "Conversion tables"),
    ("F059", "MTH", "number", "One yard is 3 feet and one mile is 5280 feet.", D1 + "Imperial units"),
    ("F060", "MTH", "number", "One pound is 16 ounces and one ton is 2000 pounds.", D1 + "Imperial units"),
    ("F061", "MTH", "number", "One kilogram is about 2.2 pounds.", D1 + "Metric to imperial table"),
    ("F062", "MTH", "number", "One US gallon is 4 quarts, which is about 3.79 litres.", D1 + "Imperial units and conversion table"),
    ("F063", "MTH", "number", "One cubic metre holds 1000 litres, and one cubic centimetre is one millilitre.", D1 + "Metric conversions"),
    ("F064", "MTH", "number", "One square metre is 10 000 square centimetres, not 100.", D1 + "Metric conversions, area"),
    ("F065", "MTH", "number", "One litre of water has a mass of one kilogram.", D1 + "Metric conversions, water"),
    ("F066", "MTH", "rule", "To convert Fahrenheit to Celsius, subtract 32 and then divide by 1.8; to convert Celsius to Fahrenheit, multiply by 1.8 and then add 32.", D1 + "Temperature"),
    ("F067", "MTH", "rule", "The volume of a rectangular box is its length times its width times its height, and the answer is in cubic units.", D1 + "Area and volume"),
    ("F068", "MTH", "number", "On a metric drawing at a scale of 1:50, one millimetre on the drawing stands for 50 millimetres on the object.", D3 + "Scales"),

    # ---- Introduction to Hand Tools (00103) ----
    ("F080", "HND", "rule", "A steel hammer is never struck against a hardened steel surface; use a soft-face hammer, or put copper, brass, fibre or wood between the hammer and the steel.", TM867 + "Hammers"),
    ("F082", "HND", "rule", "Pliers are not used to turn a nut; a wrench is the tool for nuts.", TM867 + "Pliers and nippers"),
    ("F083", "HND", "rule", "A pin is driven out with a pin punch or taper punch, never with a cone-pointed punch such as a centre punch.", TM867 + "Punches"),
    ("F084", "HND", "rule", "A punch or chisel with a mushroomed head is not used until the head has been ground back to its original shape.", TM867 + "Punches; " + S3080 + "Hand tools"),
    ("F085", "HND", "rule", "A file is never used without a handle fitted on its tang.", TM867 + "Files and rasps"),
    ("F086", "HND", "rule", "A clogged file is cleaned with a wire brush pushed along the line of the teeth, and is never knocked against a vise to clear it.", TM867 + "Files and rasps"),
    ("F087", "HND", "rule", "Files are stored dry and apart from each other, so that their faces and edges cannot touch.", TM867 + "Files and rasps"),
    ("F088", "HND", "rule", "A hacksaw blade is fitted with its teeth pointing away from the handle, so that it cuts on the forward stroke.", TM867 + "Hacksaws"),
    ("F090", "HND", "number", "For soft, thick metals such as aluminium and copper, a coarse hacksaw blade with 14 teeth per inch is chosen.", TM867 + "Hacksaws"),
    ("F091", "HND", "rule", "A new hacksaw blade is not started in a cut made by another blade; turn the work over and start from the opposite side.", TM867 + "Hacksaws"),
    ("F093", "HND", "rule", "Rip saw teeth cut like chisels and are used along the grain; crosscut saw teeth cut like knives and are used across the grain.", TM867 + "Wood saws"),
    ("F095", "HND", "sequence", "To check a level, take a reading, turn the level end for end on the same surface and read again; the bubble must sit in the same place both times.", N256 + "Levels"),
    ("F099", "HND", "role", "A sliding T-bevel is used to copy an angle from the work or to lay out an angle set from a protractor.", N256 + "Squares"),
    ("F100", "HND", "rule", "A heavier plumb bob is chosen when the work is in a windy place.", N256 + "Plumb bobs"),
    ("F101", "HND", "rule", "Slip-joint pliers cut only soft wire and nails; cutting hard or heavy wire with them springs the jaws.", N256 + "Pliers and tongs"),
    ("F102", "HND", "rule", "Diagonal cutting pliers are for cutting only and are not used to grip or hold work.", N256 + "Pliers and tongs"),
    ("F103", "HND", "rule", "Soft work held in a vise is protected by brass or copper caps placed over the vise jaws.", N256 + "Vises"),
    ("F104", "HND", "rule", "Hand screw clamps are used on wood only.", N256 + "Clamps"),
    ("F105", "HND", "rule", "A clamp is tightened by hand only, never with a wrench or a bar on its screw.", N256 + "Clamps"),
    ("F107", "HND", "condition", "Where flammable gases, volatile liquids or explosives are stored or used, spark-resistant tools made of non-ferrous metal are used in place of iron and steel tools.", S3080 + "Hand tools"),

    # ---- Introduction to Power Tools (00104) ----
    ("F120", "PWR", "rule", "On a portable circular saw the upper guard covers the whole blade, and the lower guard draws back for the cut and must return by itself to cover the teeth when the saw is lifted from the work.", S3080 + "Guards"),
    ("F122", "PWR", "definition", "A constant-pressure switch shuts the power off as soon as the operator releases it.", S3080 + "Operating controls and switches"),
    ("F123", "PWR", "rule", "Hand-held drills, chain saws, reciprocating saws and circular saws with blades over 2 inches must have a constant-pressure switch.", S3080 + "Operating controls and switches"),
    ("F126", "PWR", "rule", "An electric tool must have a three-wire cord with a ground, be double insulated, or be powered by a low-voltage isolation transformer.", S3080 + "Electric tools"),
    ("F127", "PWR", "rule", "When an adapter is used to fit a three-prong plug to a two-hole receptacle, the adapter's wire must be attached to a known ground, and the third prong is never removed from the plug.", S3080 + "Electric tools"),
    ("F128", "PWR", "sequence", "In the ring test, an abrasive wheel is tapped gently with a light non-metallic tool: a clear ring means it is sound, and a cracked or dead sound means it must not be used.", S3080 + "Portable abrasive wheel tools"),
    ("F129", "PWR", "rule", "An abrasive wheel must fit freely on the spindle, and the spindle nut is tightened only enough to hold the wheel without distorting the flange.", S3080 + "Portable abrasive wheel tools"),
    ("F130", "PWR", "rule", "While an abrasive wheel runs up to full speed, the operator stands out of the plane of rotation, and grinding starts only once the wheel is at full speed.", S3080 + "Portable abrasive wheel tools"),
    ("F131", "PWR", "rule", "A hand-held grinder is never clamped in a vise.", S3080 + "Portable abrasive wheel tools"),
    ("F132", "PWR", "number", "A pneumatic tool that shoots nails, rivets or staples at more than 100 psi must have a device that stops it firing unless the muzzle is pressed against the work.", S3080 + "Pneumatic tools"),
    ("F133", "PWR", "number", "An air hose more than 1/2 inch in diameter needs a safety excess flow valve at the source of the air supply.", S3080 + "Pneumatic tools"),
    ("F134", "PWR", "rule", "A chipping hammer has a safety clip or retainer so that the chisel cannot be shot out of the barrel.", S3080 + "Pneumatic tools"),
    ("F137", "PWR", "sequence", "After a misfire, a powder-actuated tool is held in the operating position for at least 30 seconds before the operator tries again; if it still fails, it is held for another 30 seconds and the load is then removed.", S3080 + "Powder-actuated tools"),
    ("F138", "PWR", "rule", "A cartridge that has misfired in a powder-actuated tool is put straight into water.", S3080 + "Powder-actuated tools"),
    ("F139", "PWR", "number", "With a high-velocity powder-actuated tool, a fastener is not driven into steel closer than 1/2 inch from an unsupported corner or edge unless a special guard, fixture or jig is used.", S3080 + "Powder-actuated tools"),
    ("F140", "PWR", "rule", "When a powder-actuated fastener is fired into an existing hole, an alignment guide is used.", S3080 + "Powder-actuated tools"),
    ("F141", "PWR", "rule", "A jack is not left holding a raised load: the load is blocked up as soon as it has been lifted.", S3080 + "Jacks"),

    # ---- Introduction to Construction Drawings (00105) ----
    ("F150", "DRW", "role", "The title block sits in the lower right corner of a drawing and gives the drawing number, the name of the item, the scale and the date.", N040 + "ch. 1; " + D3 + "Drawing layout"),
    ("F151", "DRW", "rule", "A print is not measured with a rule to get a size for cutting or installing: the written dimensions are used, because paper shrinks and stretches.", N040 + "ch. 1; " + D3 + "Scales"),
    ("F152", "DRW", "role", "The revision block lists each change to a drawing with its number or letter, a short description and the date, and work is done from the latest revision.", N040 + "ch. 1; " + D3 + "Drawing layout"),
    ("F153", "DRW", "sign", "A hidden line is a line of short, evenly spaced dashes and shows an edge that cannot be seen in that view.", N040 + "ch. 2; " + D3 + "Lines"),
    ("F154", "DRW", "sign", "A centre line is drawn as alternating long and short dashes and marks the centre of a hole, an arc or a symmetrical part.", N040 + "ch. 2; " + D3 + "Lines"),
    ("F155", "DRW", "sign", "A phantom line is drawn as long dashes separated by pairs of short dashes and shows another position of a moving part, an adjacent part or repeated detail.", N040 + "ch. 2; " + D3 + "Lines"),
    ("F156", "DRW", "sign", "A cutting plane line shows where a section is cut through the object, and its arrowheads show the direction in which the section is viewed.", N040 + "ch. 2; " + D3 + "Lines"),
    ("F157", "DRW", "sign", "Section lines are thin parallel lines, usually at 45 degrees, drawn on the surface that the cutting plane has cut, and their pattern changes with the material.", N040 + "ch. 2; " + D3 + "Lines"),
    ("F158", "DRW", "sign", "A dimension line ends in arrowheads and runs between two extension lines, and the extension lines stop short of the object.", D3 + "Lines"),
    ("F159", "DRW", "sign", "A long break is shown by a thin straight line with zigzags, and a short break by a thick, wavy freehand line.", N040 + "ch. 2; " + D3 + "Lines"),
    ("F160", "DRW", "sign", "A leader is a thin angled line that runs from a note to the exact part the note refers to.", N040 + "ch. 1; " + D3 + "Lines"),
    ("F161", "DRW", "rule", "In a three-view orthographic drawing, the top view is placed directly above the front view and the right side view is placed to the right of the front view.", N040 + "ch. 3"),
    ("F162", "DRW", "definition", "An isometric drawing shows three faces in one view, with vertical lines drawn vertical and horizontal lines drawn at 30 degrees to the horizontal.", D3 + "Views"),
    ("F163", "DRW", "definition", "An oblique drawing shows the front face in its true shape and to scale, with the receding lines drawn back at 30 to 45 degrees.", D3 + "Views"),
    ("F164", "DRW", "definition", "A floor plan is a top view looking down through the building, and an elevation shows a vertical face of the building, such as an outside wall.", D3 + "Views"),
    ("F165", "DRW", "number", "At an architect's scale of 1/4 inch = 1 foot 0 inches, the length of a line in inches is multiplied by 4 to give the real length in feet; at 1/8 inch scale it is multiplied by 8.", D3 + "Scales"),
    ("F166", "DRW", "rule", "An architect's scale is divided in inches and fractions of an inch, and a civil engineer's scale is divided in feet and decimal parts of a foot.", D3 + "Drafting tools, scale rulers"),
    ("F167", "DRW", "definition", "On drawings, NTS means not to scale, TYP means typical and O/C means on centre.", D3 + "Abbreviations"),
    ("F168", "DRW", "definition", "Specifications are the written description of the materials and procedures for the job, and they form part of the contract documents.", D3 + "Specifications; " + D6 + "Project documents"),
    ("F169", "DRW", "role", "A schedule lists building parts such as doors and windows once each, and each item is then shown on the drawings by its symbol.", D6 + "Project documents"),

    # ---- Basic Communication Skills (00107) ----
    ("F180", "COM", "rule", "To paraphrase is to repeat in your own words what the speaker said, once the speaker has finished, so that the speaker knows the message was understood.", B3 + "Learning Task 2"),
    ("F182", "COM", "rule", "To validate a speaker is to show that you have heard them, for example with a nod or a respectful comment; it does not mean that you agree.", B3 + "Learning Task 2"),
    ("F187", "COM", "definition", "A passive-aggressive communicator appears to agree but resists in hidden ways, such as muttering or withholding communication.", B3 + "Learning Task 4"),
    ("F188", "COM", "definition", "An assertive communicator is direct, firm, honest and clear about their own ideas and wants, without dismissing the ideas of others.", B3 + "Learning Task 4"),
    ("F189", "COM", "rule", "In a disagreement, an I statement states the speaker's own feelings without blame, while a you statement tends to make the listener defensive and shuts communication down.", B3 + "Learning Task 4"),
    ("F195", "COM", "definition", "A work order is a written document, usually internal, that describes the job to be done, the repair or installation details and any deadline.", D6 + "Orders and coordination"),
    ("F196", "COM", "definition", "A change order is the written document that alters the original scope of work by adding or removing work, and it may change the contract price or the completion date.", D6 + "Orders and coordination"),
    ("F197", "COM", "definition", "A request for information, or RFI, is the written request used to clarify a detail, specification, product or process, and it can lead to a change order.", D6 + "Orders and coordination"),
    ("F262", "COM", "rule", "Only one person at a time gives signals to a crane, but anyone who sees a safety problem gives the stop or emergency stop signal, and the operator obeys it no matter who gives it.", CRSIG + "who may signal"),
    ("F265", "COM", "sign", "The crane hand signal for stop is one arm held out to the side, palm down, swung back and forth; emergency stop is the same movement made with both arms.", CRHND + "stop and emergency stop"),

    # ---- Basic Employability Skills (00108) ----
    ("F212", "EMP", "sequence", "A STAR answer to a behavioural interview question describes the situation or task, then the action taken, then the result.", DOL + "Problem Solving, activity 25"),
    ("F213", "EMP", "rule", "In the action part of a STAR interview answer, the candidate says what they themselves did, not what they might do.", DOL + "Problem Solving, activity 25"),
    ("F224", "EMP", "definition", "Hard skills are credentials and proven abilities such as a trade certificate, and soft skills are personal qualities such as being dependable, punctual and willing to learn.", B2 + "Employer expectations"),
    ("F225", "EMP", "definition", "Bullying is repeated or systematic behaviour meant to belittle, intimidate, coerce or isolate a person, and sexual harassment is unwanted or unwelcome conduct of a sexual nature.", B2 + "Respectful workplace"),
    ("F270", "EMP", "number", "A worker who is punished for raising a safety concern must file the retaliation complaint with OSHA within 30 days of the retaliation.", OSHAW + "retaliation complaints"),
    ("F271", "EMP", "condition", "OSHA protects a refusal to do a task only when all of these are true: the worker has asked the employer to remove the danger where possible, the worker truly believes the danger is imminent, a reasonable person would agree there is a real danger of death or serious injury, and there is no time to have it corrected through an OSHA inspection.", OSHAR + "conditions"),
    ("F272", "EMP", "rule", "A worker who refuses a task because of imminent danger asks the employer to correct the hazard or assign other work, and stays at the worksite until the employer orders them to leave.", OSHAR + "steps to take"),
    ("F275", "EMP", "rule", "Overtime is worked out for each workweek by itself: hours may not be averaged over two or more weeks, so 50 hours one week and 30 the next still earns 10 hours of overtime.", FS23 + "workweek"),
    ("F276", "EMP", "rule", "Federal wage law does not require overtime pay just because work falls on a Saturday, a Sunday or a holiday; overtime depends only on hours over 40 in the workweek.", FS23 + "weekends and holidays"),
    ("F278", "EMP", "number", "A new employee completes and signs Section 1 of Form I-9 no later than the first day of employment.", I9S1 + "when to complete"),
    ("F280", "EMP", "rule", "For Form I-9 the employee chooses which documents to show, either one from List A or one from List B together with one from List C, and the employer may not say which ones; the documents must be originals and unexpired.", I9S2 + "choice of documents"),

    # ---- Introduction to Materials Handling (00109) ----
    ("F240", "MAT", "number", "Lumber that is handled by hand is stacked no more than 16 feet high.", S2236 + "Stacking materials"),
    ("F241", "MAT", "number", "Lumber that is handled with a forklift is stacked no more than 20 feet high.", S2236 + "Stacking materials"),
    ("F242", "MAT", "number", "Loose bricks are stacked no more than 7 feet high.", S2236 + "Stacking materials"),
    ("F243", "MAT", "number", "When a stack of loose bricks reaches 4 feet, it is tapered back 2 inches for every foot of height above the 4-foot level.", S2236 + "Stacking materials"),
    ("F244", "MAT", "number", "When masonry blocks are stacked higher than 6 feet, the stack is tapered back one half block for each tier above the 6-foot level.", S2236 + "Stacking materials"),
    ("F245", "MAT", "number", "Bagged material is stacked by stepping back the layers and cross-keying the bags at least every ten layers.", S2236 + "Stacking materials"),
    ("F246", "MAT", "number", "In a building under construction, stored material is kept at least 6 feet away from a hoistway.", S2236 + "Storing materials"),
    ("F247", "MAT", "rule", "All nails are taken out of used lumber before it is stacked.", S2236 + "Stacking materials"),
    ("F248", "MAT", "rule", "When drums, barrels or kegs are stored on their sides, the bottom tier is blocked so that it cannot roll; when they are stacked on end, planks or pallets go between the tiers.", S2236 + "Stacking materials"),
    ("F253", "MAT", "rule", "Pipes and bars are not stored in racks that face a main aisle.", S2236 + "Stacking materials"),
    ("F254", "MAT", "rule", "A sling is never shortened with a knot, a bolt or another makeshift device.", S2236 + "Slings"),
]

_T = {
    "ladders and stairs": ["F001", "F002", "F003", "F004"],
    "falls, guardrails and scaffolds": ["F005", "F006", "F008", "F010"],
    "excavations and confined spaces": ["F013", "F014", "F015"],
    "fire, gases, electrical and noise": ["F017", "F018", "F019", "F020", "F022", "F023", "F025"],
    "whole numbers, decimals and rounding": ["F030", "F031", "F033", "F035", "F036", "F037"],
    "fractions": ["F038", "F039", "F040", "F041", "F042", "F043", "F045", "F046"],
    "percent, ratio and proportion": ["F047", "F048", "F050", "F051", "F053"],
    "units, volume and scale": ["F054", "F056", "F057", "F058", "F059", "F060", "F061", "F062", "F063", "F064", "F065", "F066", "F067", "F068"],
    "hammers, punches and screwdrivers": ["F080", "F083", "F084"],
    "wrenches and pliers": ["F082", "F101", "F102", "F107"],
    "saws, files and planes": ["F085", "F086", "F087", "F088", "F090", "F091", "F093"],
    "levels, squares and layout tools": ["F095", "F099", "F100"],
    "vises and clamps": ["F103", "F104", "F105"],
    "guards, switches and electric tools": ["F120", "F122", "F123", "F126", "F127"],
    "abrasive wheel tools": ["F128", "F129", "F130", "F131"],
    "pneumatic tools": ["F132", "F133", "F134"],
    "powder-actuated tools": ["F137", "F138", "F139", "F140"],
    "jacks and hydraulic tools": ["F141"],
    "drawing components and documents": ["F150", "F151", "F152", "F167", "F168", "F169"],
    "lines on drawings": ["F153", "F154", "F155", "F156", "F157", "F158", "F159", "F160"],
    "views and scales": ["F161", "F162", "F163", "F164", "F165", "F166"],
    "listening": ["F180", "F182", "F262"],
    "speaking and communication styles": ["F187", "F188", "F189", "F265"],
    "reading and writing on the job": ["F195", "F196", "F197"],
    "interviews and job skills": ["F212", "F213", "F224", "F275", "F276", "F278", "F280"],
    "conflict and workplace conduct": ["F225", "F270", "F271", "F272"],
    "stacking and storage": ["F240", "F241", "F242", "F243", "F244", "F245", "F246", "F247", "F248", "F253"],
    "lifting and moving loads": ["F254"],
}
TOPICS = {fid: name for name, ids in _T.items() for fid in ids}
