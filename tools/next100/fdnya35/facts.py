FACTS = [
    ("F001", "OPS", "number", "For indoor atmospheric air compression in New York City, the FDNY permit threshold is above 100 psig.", "FDNY A-35 p7 Permits and NYC FC 105.6 Compressing gases"),
    ("F002", "OPS", "condition", "In New York City the permit exception for compressing atmospheric air outdoors above 100 psig excludes fairs and festivals.", "FDNY A-35 p7 Permits and NYC FC 105.6 Compressing gases"),
    ("F003", "OPS", "role", "FDNY's Bureau of Fire Prevention issues permits for air compression.", "FDNY A-35 p7 Permits"),
    ("F004", "OPS", "condition", "A permit-required atmospheric air operation may use general supervision by a Certificate of Fitness holder, who need not always be on the premises.", "FDNY A-35 p7 Introduction and NYC FC 5301.4.3, FC 202 General supervision"),
    ("F005", "OPS", "rule", "The A-35 belongs to the named holder and is valid throughout New York City.", "FDNY A-35 certificate page Description and NYC Business A-35 About"),
    ("F006", "OPS", "rule", "During work under the certificate, keep it on the holder or readily available on the premises for FDNY inspection.", "FDNY A-35 p5 Test description and NYC FC 113.2 Duties"),

    ("F007", "OPS", "number", "Where floor-level flammable vapors could enter the intake, FDNY's A-35 guide calls for the compressor to stand at least five feet above ground level.", "FDNY A-35 pp7-8 Air compressors"),
    ("F008", "OPS", "condition", "In FDNY's service station example heavier-than-air vapors collecting low in the work area could ignite from compressor heat if drawn in.", "FDNY A-35 pp7-8 Air compressors"),
    ("F010", "OPS", "sequence", "After startup the A-35 guide recommends staying nearby for a few minutes to verify safe operation within the manufacturer's speed range.", "FDNY A-35 p15 Maintenance and safety procedures"),

    ("F012", "OPS", "sequence", "In FDNY's reciprocating unit the inlet valve opens automatically on the downstroke to admit air to the cylinder.", "FDNY A-35 p9 Basic operation"),
    ("F014", "OPS", "condition", "In FDNY's reciprocating unit rising cylinder pressure opens the spring-loaded discharge valve on the compression stroke.", "FDNY A-35 p9 Basic operation"),
    ("F015", "OPS", "condition", "In FDNY's reciprocating arrangement several cylinders can form a single stage when each discharges directly to the receiver.", "FDNY A-35 p9 Basic operation"),
    ("F016", "OPS", "sequence", "In FDNY's multistage reciprocating arrangement each later cylinder raises the pressure from the previous stage until the last sends air to the receiver.", "FDNY A-35 p9 Basic operation"),
    ("F018", "OPS", "condition", "The A-35 high-pressure system feeds air through successive separate compressors in series to raise pressure at each unit.", "FDNY A-35 p10 Connected compressors"),

    ("F019", "CTL", "rule", "In the A-35 description, the unloading valve releases air from the compression chamber to reduce the load on the electric motor at startup.", "FDNY A-35 p10 Unloading valve"),
    ("F021", "CTL", "condition", "In the A-35 description, reaching cutout pressure commonly triggers the unloading valve when the compressor stops.", "FDNY A-35 p11 Unloading valve"),
    ("F022", "CTL", "rule", "In the A-35 description, the tank check valve blocks air returning from the receiver to the compressor head when the unloader opens.", "FDNY A-35 p11 Check valve"),

    ("F024", "CTL", "rule", "The pressure gauge on the compression unit shows air receiver pressure, which must stay within the manufacturer's limit.", "FDNY A-35 pp11-12 Pressure gauge"),
    ("F025", "CTL", "condition", "On a start-stop compressor the pressure switch stops the motor at the upper preset pressure and restarts it when pressure falls below the lower setting.", "FDNY A-35 p17 Pressure switch"),
    ("F026", "CTL", "condition", "The compressor size and air demand determine the shutoff and restart pressures for the system.", "FDNY A-35 p17 Pressure switch"),
    ("F028", "CTL", "sign", "In the A-35 continuous-run design with a pressure switch that unloads the unit, compression stops at the set point while the motor continues.", "FDNY A-35 p18 Continuous operation"),
    ("F029", "CTL", "rule", "The compressor's warning label must identify the dangerous pressure level, which the manual should also specify.", "FDNY A-35 p18 Pressure switch"),

    ("F030", "CTL", "condition", "If the pressure switch fails to stop a dangerous pressure rise, the safety relief valve opens automatically to protect the receiver.", "FDNY A-35 pp12,18 Pressure relief valve"),
    ("F031", "CTL", "number", "The A-35 guide gives the minimum relief setting margin above operating pressure as the greater of 15 psi and 10 percent of operating pressure, subject to the receiver limit.", "FDNY A-35 p18 Pressure relief valve"),
    ("F032", "CTL", "rule", "A relief valve setting must never exceed the receiver's maximum allowable working pressure.", "FDNY A-35 p18 Pressure relief valve"),
    ("F033", "CTL", "sign", "A pressure relief valve that opens before the receiver reaches normal operating pressure may be defective.", "FDNY A-35 p18 Pressure relief valve"),

    ("F035", "CTL", "condition", "In FDNY's compressor, dust passing the intake filter can ignite from compression heat inside the cylinder.", "FDNY A-35 p12 Air intake valve"),
    ("F036", "CTL", "rule", "In the A-35 arrangement the filter and moisture separator assembly sits between the compressor and receiver to remove water and dust.", "FDNY A-35 p12 Filter and moisture separator assembly"),
    ("F038", "CTL", "condition", "In the A-35 guide small compressors typically use a fan for air cooling and larger units commonly circulate cooling water.", "FDNY A-35 p13 Cooling system"),

    ("F041", "MNT", "number", "The A-35 guide recommends testing the compressor cooling system every six months.", "FDNY A-35 p16 Cooling system"),
    ("F042", "MNT", "number", "Under the A-35 guidance, inspect and clean the air intake filter weekly.", "FDNY A-35 p16 Air intake filter"),
    ("F043", "MNT", "condition", "Under the A-35 guidance, replace the air intake filter every six months or sooner if it suffers damage.", "FDNY A-35 p16 Air intake filter"),
    ("F044", "MNT", "number", "Under the A-35 guidance, check lubricating oil level with the dipstick every week.", "FDNY A-35 p16 Lubrication oil"),
    ("F045", "MNT", "number", "Under the A-35 guidance, replace the lubricating oil every six months using the grade the compressor manufacturer specifies.", "FDNY A-35 p16 Lubrication oil"),
    ("F046", "MNT", "number", "The A-35 guide recommends testing the automatic low-oil-level switch every three months.", "FDNY A-35 p16 Automatic low-level oil indicator switch"),
    ("F047", "MNT", "sign", "Under the A-35 guidance, the automatic low-oil-level switch shuts down the compressor if the oil level falls too low.", "FDNY A-35 p14 Low oil level indicator switch"),

    ("F048", "MNT", "number", "In a heated shop above 40 F the A-35 guide calls for daily drainage of accumulated water from the receiver.", "FDNY A-35 p17 Air receiver"),
    ("F049", "MNT", "number", "Under the A-35 guidance, FDNY recommends a qualified technician pressure-test the air receiver at least once every five years.", "FDNY A-35 pp15,17 Hydrostatic test and air receiver"),
    ("F050", "MNT", "number", "The A-35 guide calls for a weekly check of safety valves by manual operation.", "FDNY A-35 p17 Air receiver"),
    ("F052", "MNT", "number", "Under the A-35 guidance, on a safely isolated compressor, belt movement over one inch during the tension check may mean the flywheel needs adjustment.", "FDNY A-35 p17 Belts"),

    ("F054", "MNT", "role", "An A-35 holder can perform minor maintenance such as replacing belts or filters, while major repairs require a qualified technician.", "FDNY A-35 p15 Maintenance and safety procedures"),
    ("F055", "MNT", "condition", "Cold weather can shrink seals and make leaks more noticeable at the receiver, tubing and fittings.", "FDNY A-35 p15 Maintenance and safety procedures"),
    ("F057", "MNT", "rule", "The motor starter protects the compressor against thermal overload from excessive electrical current.", "FDNY A-35 p17 Electrical connections"),
    ("F059", "MNT", "rule", "FDNY permits soap and water for exterior cleaning of the compressor and tanks but warns against liquid entering the tank.", "FDNY A-35 p16 Cleaning"),

    ("F060", "SAF", "sequence", "Under OSHA's general industry procedure the authorized worker isolates the compressor's energy sources before applying locks to the isolating devices.", "FDNY A-35 p19 Lockout/tagout and OSHA 1910.147(d)(3)-(4)"),
    ("F061", "SAF", "sequence", "Under OSHA's general industry procedure, after lockout the authorized worker must make stored energy such as residual air pressure safe before verifying isolation for service.", "FDNY A-35 pp15,19 Lockout/tagout and OSHA 1910.147(d)(5)-(6)"),
    ("F062", "SAF", "condition", "Under OSHA's general industry procedure, if hazardous pressure can build up again during servicing, keep verifying isolation until work ends or the risk of buildup ends.", "FDNY A-35 p19 Lockout/tagout and OSHA 1910.147(d)(5)(ii)"),
    ("F063", "SAF", "sequence", "Under OSHA's general industry procedure, notify affected employees after removing the energy control devices and before restarting the compressor.", "FDNY A-35 p19 Lockout/tagout and OSHA 1910.147(e)(2)(ii)"),

    ("F064", "SAF", "condition", "FDNY recommends a partial charge for lithium-ion devices in the work area.", "FDNY A-35 p21 Charging lithium ion"),
    ("F065", "SAF", "condition", "An incompatible charger can interfere with the battery management system's full-charge cutoff.", "FDNY A-35 p21 Charging lithium ion"),
    ("F066", "SAF", "sign", "Internal heating can cause a lithium-ion battery to reignite even days after visible flames disappear.", "FDNY A-35 p23 Unexpected re-ignition"),

    ("F067", "SAF", "number", "Under the A-35 procedure, for the storage area covered by the guide, measure the 30-foot extinguisher travel limit along the actual walking route.", "FDNY A-35 p24 Fire extinguishers"),
    ("F068", "SAF", "rule", "The QR code on an FDNY extinguisher tag leads to the current list of approved extinguisher companies.", "FDNY A-35 p26 Portable fire extinguisher tags"),
    ("F070", "SAF", "rule", "Record the monthly check date and inspector's name or initials on the back of the extinguisher tag or in an approved permanent electronic record.", "FDNY A-35 p27 Monthly extinguisher inspection"),
    ("F071", "SAF", "role", "At least annually a W-96 holder from an FDNY-approved company checks each portable extinguisher and replaces its tag with the annual inspection record.", "FDNY A-35 p27 Annual extinguisher inspection"),

    ("F073", "SAF", "sequence", "Under the A-35 procedure, for a shop fire call 911 immediately before making internal notifications and sound the local alarm after the phone report.", "FDNY A-35 p27 Notifications and NYC FC 401.2.1"),
    ("F074", "SAF", "role", "After a fire or explosion the Bureau of Fire Prevention must be notified as soon as possible in addition to the immediate emergency call.", "FDNY A-35 pp27-28 Notifications"),
]

TOPICS = {
    f"F{i:03d}": topic
    for start, end, topic in [
        (1, 6, "Air permits and supervision"),
        (7, 10, "Work area and startup duties"),
        (11, 18, "Piston cycle and stages"),
        (19, 23, "Unloading and tank check valves"),
        (24, 29, "Pressure and speed controls"),
        (30, 34, "Receiver and relief protection"),
        (35, 40, "Filtration and cooling"),
        (41, 47, "Service intervals and oil checks"),
        (48, 53, "Receiver, hose and belt maintenance"),
        (54, 59, "Repairs and electrical protection"),
        (60, 63, "Hazardous energy control"),
        (64, 66, "Battery hazards in the work area"),
        (67, 71, "Portable extinguishers"),
        (72, 75, "Hazard and incident notifications"),
    ]
    for i in range(start, end + 1)
    if any(row[0] == f"F{i:03d}" for row in FACTS)
}
