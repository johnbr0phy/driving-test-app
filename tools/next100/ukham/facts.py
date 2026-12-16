"""UK Foundation radio facts. Source tags and syllabus versions are in sources.md."""

FACTS = [
    # Licence scope and oversight
    ("F101", "LIC", "rule", "A UK Foundation licence covers the UK, the Channel Islands and the Isle of Man, including their territorial seas.", "RSGB 1A1 and OFW611 4.1(a)"),
    ("F102", "LIC", "condition", "In international waters a UK Foundation licence covers operation aboard ships registered in the UK, Channel Islands or Isle of Man, with permission from the person in command.", "RSGB 1A1, 1A2 and OFW611 4.1(b), 8.3"),
    ("F103", "LIC", "number", "A UK amateur who has made no changes must confirm their licence details at least once every five years.", "RSGB 1A3 and OFW611 1.2(g)"),
    ("F104", "LIC", "rule", "A UK amateur must notify Ofcom in writing immediately when the name or address on the licence changes.", "RSGB 1A3 and OFW611 2.2"),
    ("F106", "LIC", "role", "A person authorised by Ofcom may require a UK amateur to keep a permanent log for a specified period.", "RSGB 1D2 and OFW611 8.4"),

    # Station identification
    ("F108", "LIC", "rule", "UK Foundation operators may insert a Regional Secondary Locator as the second character of their transmitted call sign.", "RSGB 1A2 and OFW611 6.22"),
    ("F109", "LIC", "rule", "An individual station may use M for a transmitter in Scotland, I in Northern Ireland, D on the Isle of Man or U in Guernsey.", "RSGB 1A2 and OFW611 6.24"),
    ("F110", "LIC", "rule", "UK operators must give their call sign as often as practicable during transmissions in a format suited to the mode.", "RSGB 1A4 and OFW611 6.21"),
    ("F111", "LIC", "condition", "For the RSGB Foundation exam a change of frequency, mode, digital protocol, supervisor or regional locator in use calls for fresh identification.", "RSGB 1A4 note"),
    ("F112", "LIC", "rule", "A UK amateur may append an inoffensive suffix after a slash if the call sign remains clear.", "RSGB 1A2 and OFW611 6.26"),

    # Supervision and messages
    ("F113", "LIC", "condition", "An unlicensed visitor may use a UK Foundation station for a normal contact with permission and direct supervision from the licensee.", "RSGB 1B1 and OFW611 6.6"),
    ("F114", "LIC", "rule", "A visitor operating under a UK amateur's supervision uses the supervisor's call sign and licence privileges.", "RSGB 1B1 and OFW611 6.9"),
    ("F115", "LIC", "condition", "For RSGB purposes a visiting licensee using their own call sign treats the borrowed radio as their own radio equipment.", "RSGB 1B1 note"),
    ("F116", "LIC", "rule", "An initial CQ call is an exception to the UK restriction on transmissions for general reception.", "RSGB 1C1 and OFW611 6.20(a)"),
    ("F118", "LIC", "condition", "UK amateurs may encrypt control signals exchanged between earth command stations and space stations in the amateur satellite service.", "RSGB 1C2 and OFW611 6.19(b)"),
    ("F119", "LIC", "rule", "Ordinary Morse code does not count as encryption that obscures a message under the UK amateur licence.", "RSGB 1C2 note and OFW611 6.19(b)"),

    # Public EMF exposure
    ("F120", "LIC", "number", "Ofcom's amateur EMF condition defines relevant equipment by authorisation to transmit above 10 W EIRP or 6.1 W ERP.", "RSGB 1G1 and OFW611 10.1(z)"),
    ("F122", "LIC", "rule", "For EMF assessments Ofcom excludes the licensee, owner, operator, installer and people acting in their work or public duties from the general public.", "RSGB 1G1 and OFW611 10.1(n)"),
    ("F123", "LIC", "rule", "The RSGB calls for a record of why an EMF assessment found no further action necessary.", "RSGB 1G1 note 2 and OFW611 9.6"),

    # Foundation bands and limits
    ("F124", "LIC", "number", "In RSGB EX307 the Foundation limit for a normal ground station on 144 to 146 MHz is 25 W peak envelope power.", "RSGB 1H1 and EX307 Schedule 1, 144 MHz"),
    ("F125", "LIC", "number", "RSGB EX307 limits airborne Foundation operation in the 14 MHz band to 500 mW EIRP.", "RSGB 1A1, 1H1 and EX307 Schedule 1, 14000 to 14350 kHz"),
    ("F126", "LIC", "number", "RSGB EX307 limits Foundation transmissions on 135.7 to 137.8 kHz to 1 W ERP.", "RSGB 1H1 and EX307 Schedule 1, 135.7 kHz"),
    ("F127", "LIC", "condition", "RSGB EX307 excludes Foundation operation on 431 to 432 MHz within 100 km of Charing Cross in London.", "RSGB 1H1 and EX307 Schedule 1, 431 MHz"),
    ("F128", "LIC", "rule", "RSGB EX307 shows the amateur service as secondary on 10100 to 10150 kHz.", "RSGB 1H1 and EX307 Schedule 1, 10100 kHz"),
    ("F129", "LIC", "rule", "In RSGB EX307 the amateur satellite allocation on the 20 metre band runs from 14000 to 14250 kHz.", "RSGB 1H1 and EX307 Schedule 1, 14000 to 14350 kHz"),
    ("F130", "LIC", "condition", "RSGB EX307 restricts amateur satellite use of 5650 to 5670 MHz to the Earth-to-space direction.", "RSGB 1H1 and EX307 Schedule 1, 5650 MHz"),
    ("F131", "LIC", "number", "RSGB EX307 limits terrestrial Foundation transmissions on 2400 to 2450 MHz to 2 W peak envelope power.", "RSGB 1H1 and EX307 Schedule 1, 2400 MHz"),

    # Circuits and power
    ("F201", "TEC", "rule", "The same current flows through all components in a single series circuit.", "RSGB 2A2"),
    ("F202", "TEC", "rule", "Components connected in parallel have the same potential difference across them.", "RSGB 2A2"),
    ("F203", "TEC", "rule", "DC power in watts is the voltage in volts multiplied by the current in amperes.", "RSGB 2B1 and Part 1 p1.3"),
    ("F204", "TEC", "rule", "For a fixed resistor, the voltage in volts equals the current in amperes multiplied by the resistance in ohms.", "RSGB 2C1, Ohm's law"),
    ("F205", "TEC", "rule", "The supply current for parallel loads equals the sum of their branch currents.", "RSGB 2C1"),
    ("F206", "TEC", "rule", "The voltage drops across resistors in a series circuit add up to the supply voltage.", "RSGB 2C2"),
    ("F207", "TEC", "condition", "The RSGB lists brass and carbon as conductors and dry glass and ceramics as insulators.", "RSGB 2A1"),
    ("F208", "TEC", "definition", "A secondary cell can be recharged because its chemical reaction is reversible.", "RSGB 2J1"),

    # Frequencies and digital signals
    ("F209", "TEC", "number", "The RSGB Foundation syllabus gives the audio range for speech communication as 300 Hz to 3 kHz.", "RSGB 2E2"),
    ("F210", "TEC", "number", "The UK mains supply has a frequency of 50 Hz.", "RSGB 2E2"),
    ("F211", "TEC", "rule", "At a fixed wave speed, doubling a radio signal's frequency halves its wavelength.", "RSGB 2E7"),
    ("F212", "TEC", "number", "RSGB EX307 uses 300 million metres per second for the speed of radio waves.", "RSGB 2E7 and EX307 Frequency Allocation Table heading"),
    ("F213", "TEC", "definition", "A digital signal represents a series of discrete values at successive sampling intervals.", "RSGB 2F1"),
    ("F214", "TEC", "role", "An ADC samples the incoming analogue waveform to supply numbers to a digital processor.", "RSGB 2F2"),

    # Modulation and sidebands
    ("F301", "TRX", "role", "The modulator puts audio or data onto a radio frequency carrier.", "RSGB 3A1 and 3A2"),
    ("F302", "TRX", "condition", "A transmitter can send data by feeding audio tones from a computer sound card into the modulator.", "RSGB 3A2"),
    ("F303", "TRX", "definition", "The new frequencies produced when an audio tone modulates a carrier are called sidebands.", "RSGB 3A3"),
    ("F304", "TRX", "rule", "Conventional full-carrier AM transmits a carrier and two sidebands.", "RSGB 3A3 and Table 2 p3.2"),

    # Transmitter stages and faults
    ("F306", "TRX", "role", "The carrier oscillator sets the operating frequency of a simple transmitter.", "RSGB 3C1"),
    ("F307", "TRX", "role", "The microphone amplifier drives the modulator and limits the audio frequencies passed on to it.", "RSGB 3E1"),
    ("F309", "TRX", "sign", "Excessive AM modulation causes distortion and can interfere with adjacent channels.", "RSGB 3G1"),
    ("F310", "TRX", "sign", "Excessive FM deviation can cause interference on adjacent channels.", "RSGB 3G1"),

    # Reception and software defined radio
    ("F311", "TRX", "sequence", "In the RSGB analogue receiver diagram, tuning and RF amplification precede detection, followed by audio amplification.", "RSGB 3H2 and Table 2 p3.2"),
    ("F312", "TRX", "role", "A detector recovers the information carried on the modulated receiver input.", "RSGB 3H1 and 3K1"),
    ("F314", "TRX", "sequence", "In the RSGB digital receiver the signal passes from an ADC through a digital processor and a DAC to the audio amplifier.", "RSGB 3M1 and Table 2 p3.2"),
    ("F315", "TRX", "role", "The software in an SDR receiver uses a filter to select the wanted signal from the digitised input.", "RSGB 3M1"),
    ("F316", "TRX", "role", "An SDR transmitter generates the modulated signal in software.", "RSGB 3M1"),

    # Feeder types and losses
    ("F401", "ANT", "definition", "Balanced twin feeder carries equal and opposite signals in its two wires.", "RSGB 4A1"),
    ("F402", "ANT", "definition", "Coaxial cable is an unbalanced feeder with a centre conductor surrounded by a screen.", "RSGB 4A1"),
    ("F403", "ANT", "condition", "Extra length of the same feeder increases signal loss on both transmit and receive.", "RSGB 4A2"),
    ("F404", "ANT", "rule", "Feeder loss increases with frequency, so at UHF choose a cable with low loss in dB per unit length.", "RSGB 4A2"),
    ("F405", "ANT", "rule", "The RSGB recommends a balun where unbalanced coaxial cable feeds a balanced dipole.", "RSGB 4B1"),
    ("F406", "ANT", "condition", "A poor connection to the coaxial braid at a plug can allow RF to leak into or out of the cable.", "RSGB 4G1"),

    # Antenna patterns and gain
    ("F407", "ANT", "rule", "A vertical half-wave dipole is omnidirectional in the horizontal plane.", "RSGB 4C2"),
    ("F408", "ANT", "role", "A Yagi achieves directional gain by concentrating radiation in a particular direction.", "RSGB 4C3"),
    ("F409", "ANT", "rule", "Calculate ERP by multiplying power at the antenna feed point by the antenna's linear gain relative to a half-wave dipole.", "RSGB 4C3 and OFW611 10.1(h)"),
    ("F410", "ANT", "number", "For power calculations the RSGB EX307 table gives factors of 2, 4, 8 and 10 for gains of 3, 6, 9 and 10 dB respectively.", "RSGB 4C3 and EX307 dB Conversion Table"),
    ("F411", "ANT", "definition", "EIRP measures directional power against a theoretical antenna that radiates equally in all directions.", "RSGB 4C4 and OFW611 10.1(g)"),
    ("F412", "ANT", "rule", "For a direct VHF or UHF path match the receiving antenna's polarisation to the transmitting antenna's polarisation.", "RSGB 4C5"),
    ("F413", "ANT", "condition", "Matching antenna polarisation matters less on HF skywave paths because the ionosphere can change polarisation.", "RSGB 4C5"),

    # Matching and SWR
    ("F414", "ANT", "condition", "A mismatch between feeder and antenna reflects power towards the transmitter and produces standing waves.", "RSGB 4C6 and 4E1"),
    ("F415", "ANT", "sign", "A high standing wave ratio at the transmitter suggests an antenna or feeder mismatch, which can occur away from the design frequency.", "RSGB 4E2"),
    ("F416", "ANT", "role", "An SWR meter checks how well the antenna system matches the transmitter.", "RSGB 4E2"),
    ("F418", "ANT", "rule", "The impedance at an antenna's feed point depends on the antenna's dimensions and the signal wavelength.", "RSGB 4C6"),

    # HF and the ionosphere
    ("F501", "PRO", "number", "The RSGB Foundation syllabus places the ionised layers of the ionosphere at about 70 to 400 km above Earth.", "RSGB 5B1"),
    ("F502", "PRO", "condition", "Ultraviolet radiation from the Sun is the main cause of ionisation in the ionosphere.", "RSGB 5B1"),
    ("F503", "PRO", "condition", "On HF, refraction in the ionosphere can return signals to Earth far beyond the horizon.", "RSGB 5B2"),
    ("F504", "PRO", "condition", "HF skywave propagation varies with frequency, time of day, season and solar activity.", "RSGB 5B2"),
    ("F505", "PRO", "definition", "An HF band described as open supports skywave propagation.", "RSGB 5B2"),

    # VHF and UHF paths
    ("F506", "PRO", "condition", "VHF and UHF signals normally pass through the ionosphere instead of returning to Earth.", "RSGB 5A2"),
    ("F507", "PRO", "rule", "Under typical conditions direct VHF and UHF contacts extend little beyond line of sight.", "RSGB 5C1"),
    ("F508", "PRO", "condition", "A tropospheric duct can trap VHF signals and carry them well beyond their normal range.", "RSGB 5C1 and VHF guide, Tropospheric enhancements"),
    ("F509", "PRO", "condition", "Patches of unusually dense ionisation in the E layer can extend VHF range through sporadic E.", "RSGB 5C1 and VHF guide, Summer Sporadic-E"),
    ("F510", "PRO", "condition", "Heavy rain, hail or falling snow can weaken radio signals at UHF and above.", "RSGB 5C2"),
    ("F511", "PRO", "rule", "On VHF or UHF raising an antenna can improve both transmission and reception while raising transmitter power helps the outgoing signal alone.", "RSGB 5C3"),

    # Interference sources and routes
    ("F603", "EMC", "condition", "At VHF and UHF a strong local signal can enter equipment directly through its internal circuits.", "RSGB 6C1"),
    ("F604", "EMC", "condition", "House wiring and telephone lines can carry a nearby amateur signal into domestic equipment.", "RSGB 6C1"),
    ("F605", "EMC", "condition", "On HF, a television aerial downlead can pick up an interfering signal even when the aerial itself does not.", "RSGB 6C1 and Filters, Filter types and characteristics"),
    ("F606", "EMC", "sign", "Vehicle ignition and battery charging systems can introduce interference into mobile radio reception.", "RSGB 6F3"),

    # Filters and EMC tests
    ("F607", "EMC", "rule", "Fit an interference filter on a lead as close as possible to the affected device.", "RSGB 6D1"),
    ("F608", "EMC", "condition", "Winding a loudspeaker lead through a suitable ferrite ring can reduce RF breakthrough into an audio system.", "RSGB 6D1 and Filters, Audio systems"),
    ("F609", "EMC", "rule", "A dummy load replaces the transmitting antenna with a screened resistor of suitable resistance and power rating.", "RSGB 6D4"),
    ("F610", "EMC", "condition", "Interference that persists on a screened dummy load can indicate RF leaving the transmitter on power or interface leads.", "RSGB 6D4"),
    ("F611", "EMC", "role", "A ferrite choke presents a high impedance to unwanted RF on a cable while passing the wanted signal.", "RSGB 6D1 and Filters, Use of ferrite chokes"),
    ("F612", "EMC", "condition", "A suitable filter in a TV's aerial cable can reduce breakthrough while allowing the wanted UHF television signal through.", "RSGB 6D1 and Filters, TV and video"),

    # Home and mobile EMC
    ("F613", "EMC", "rule", "The RSGB favours a balanced horizontal dipole over an end-fed wire at HF to reduce domestic interference.", "RSGB 6E1"),
    ("F614", "EMC", "role", "A station RF earth helps keep radio frequency current out of the mains earth system.", "RSGB 6E2"),
    ("F615", "EMC", "role", "The vehicle owner is responsible for compatibility between a mobile radio installation and the vehicle's electronics.", "RSGB 6F1"),
    ("F616", "EMC", "sequence", "Test a new mobile installation with the vehicle stationary and all electronic systems running before road tests.", "RSGB 6F2"),

    # Contacts and logs
    ("F701", "OPS", "sequence", "Before calling CQ, listen and then ask whether the frequency is in use, giving your call sign.", "RSGB 7A1 and First QSO"),
    ("F702", "OPS", "sequence", "After establishing contact on a VHF or UHF calling channel move to a suitable working frequency.", "RSGB 7A3"),
    ("F703", "OPS", "rule", "UK amateurs normally use UTC when recording contact times in their station logs.", "RSGB 7A6"),
    ("F704", "OPS", "rule", "An RST report gives readability first, signal strength second and CW tone quality third.", "RSGB 7E2 and IARU 13.4"),
    ("F705", "OPS", "number", "The RST readability scale runs from 1 for unreadable to 5 for perfectly readable.", "RSGB 7E2 and IARU Table 13-A"),
    ("F706", "OPS", "number", "On the RST strength scale 3 means weak, 5 fairly good, 7 moderately strong and 9 very strong.", "RSGB 7E2 and IARU Table 13-B"),
    ("F707", "OPS", "rule", "The international radiotelephony spelling words for M, N, Q, R, S and U are Mike, November, Quebec, Romeo, Sierra and Uniform.", "RSGB 7A5 and IARU Table 11-A"),

    # Exam band plans
    ("F708", "OPS", "rule", "The normal amateur voice convention on the 7 and 14 MHz bands is lower sideband on 7 MHz and upper sideband on 14 MHz.", "RSGB 7B1 and EX307 Sideband usage"),
    ("F709", "OPS", "number", "On the EX307 two metre plan use 145.500 MHz for FM calling and 144.6125 MHz for UK digital voice calling.", "RSGB 7B1 and EX307 2m, Note 12"),
    ("F710", "OPS", "rule", "RSGB EX307 reserves 14099 to 14101 kHz exclusively for beacons.", "RSGB 7B1 and EX307 20m"),
    ("F711", "OPS", "number", "The RSGB EX307 plan limits necessary bandwidth to 500 Hz in the 14070 to 14089 kHz narrowband segment.", "RSGB 7B1 and EX307 20m"),
    ("F712", "OPS", "rule", "RSGB EX307 allocates 145.806 to 146.000 MHz exclusively to satellites, so terrestrial stations should avoid it.", "RSGB 7G1 and EX307 2m"),
    ("F713", "OPS", "rule", "The RSGB EX307 allocation chart assigns 117.975 to 137 MHz to aeronautical mobile use.", "RSGB 7B2 and EX307 Frequency Allocation Table"),

    # Repeaters and digital operation
    ("F714", "OPS", "role", "The main purpose of an amateur repeater is to extend mobile stations' range.", "RSGB 7C1"),
    ("F715", "OPS", "rule", "An operator using RV48 on the EX307 plan transmits on the repeater input at 145.000 MHz and listens on its output at 145.600 MHz.", "RSGB 7C1 and EX307 2m, Note 2"),
    ("F716", "OPS", "rule", "Simplex contacts should avoid repeater frequencies.", "RSGB 7C1"),
    ("F717", "OPS", "condition", "An FM repeater using CTCSS requires the correct access tone, which can vary between repeaters.", "RSGB 7C1 and EX307 FM Repeater and Gateway Access"),
    ("F718", "OPS", "condition", "Different digital voice systems may be incompatible even when the radios are tuned to the same frequency.", "RSGB 7F1"),
    ("F719", "OPS", "rule", "Before using a borrowed digital voice radio under your own licence, change any embedded call sign to your own.", "RSGB 7F1"),
    ("F720", "OPS", "rule", "When connecting an external audio source to a transmitter, check the push-to-talk line and the audio level.", "RSGB 7D1"),

    # Electrical protection
    ("F801", "SAF", "number", "The RSGB Foundation syllabus uses about 30 mA of current to earth for a domestic RCBO's shock protection.", "RSGB 8A5"),
    ("F803", "SAF", "rule", "A modern UK plug takes brown to live, blue to neutral and green and yellow to earth.", "RSGB 8A3 and ESF Plugs and fuses"),
    ("F804", "SAF", "rule", "A UK mains plug's cable grip clamps the outer sheath of the flex.", "RSGB 8A3 and ESF Plugs and fuses"),
    ("F805", "SAF", "condition", "A low-voltage station supply can deliver enough current to start a wiring fire during a short circuit.", "RSGB 8A1 and 8A8, Shack Electrical safety"),
    ("F806", "SAF", "condition", "Capacitors in radio equipment can retain a hazardous charge after the mains supply has been disconnected.", "RSGB 8A6 and Shack Electrical safety"),

    # Radio frequency hazards
    ("F808", "SAF", "condition", "The main health effect of excessive radio frequency exposure is heating of body tissue.", "RSGB 8D1"),
    ("F809", "SAF", "condition", "The eyes are particularly vulnerable to damage from excessive RF exposure.", "RSGB 8D1 and 8D3"),
    ("F810", "SAF", "role", "ICNIRP publishes the public RF exposure guidelines that Ofcom uses for amateur radio.", "RSGB 8D2 and OFW611 9.1 and 10.1(o)"),
    ("F811", "SAF", "condition", "An ungrounded metal object near a transmitting station can carry enough RF to cause a contact burn.", "RSGB 8D4 and Shack RF Safety"),
    ("F812", "SAF", "rule", "The RSGB's guidance on placing transmitting antennas out of reach excludes low-powered equipment such as handheld radios.", "RSGB 8D4 note"),

    # Mast and field safety
    ("F813", "SAF", "number", "For a leaning ladder at an antenna installation, use four units of vertical height for each unit the base stands out.", "RSGB 8C2"),
    ("F815", "SAF", "condition", "An overhead power line can arc to a nearby mast or ladder before either touches the line.", "RSGB 8F1"),
    ("F816", "SAF", "role", "The RSGB suggests the local authority building department as a source of advice on lightning protection for high antennas.", "RSGB 8E1"),
    ("F817", "SAF", "rule", "For a temporary outdoor mains supply the RSGB recommends an RCBO, which protects against both earth leakage and overcurrent.", "RSGB 8A5 and 8F4"),
]

TOPICS = {
    **{f"F{n}": "licence scope and oversight" for n in (101, 102, 103, 104, 106)},
    **{f"F{n}": "station identification" for n in (108, 109, 110, 111, 112)},
    **{f"F{n}": "supervision and messages" for n in (113, 114, 115, 116, 118, 119)},
    **{f"F{n}": "public EMF exposure" for n in (120, 122, 123)},
    **{f"F{n}": "Foundation bands and limits" for n in (124, 125, 126, 127, 128, 129, 130, 131)},
    **{f"F{n}": "circuits and power" for n in (201, 202, 203, 204, 205, 206, 207, 208)},
    **{f"F{n}": "frequencies and digital signals" for n in (209, 210, 211, 212, 213, 214)},
    **{f"F{n}": "modulation and sidebands" for n in (301, 302, 303, 304)},
    **{f"F{n}": "transmitter stages and faults" for n in (306, 307, 309, 310)},
    **{f"F{n}": "reception and software defined radio" for n in (311, 312, 314, 315, 316)},
    **{f"F{n}": "feeder types and losses" for n in (401, 402, 403, 404, 405, 406)},
    **{f"F{n}": "antenna patterns and gain" for n in (407, 408, 409, 410, 411, 412, 413)},
    **{f"F{n}": "matching and SWR" for n in (414, 415, 416, 418)},
    **{f"F{n}": "HF and the ionosphere" for n in (501, 502, 503, 504, 505)},
    **{f"F{n}": "VHF and UHF paths" for n in (506, 507, 508, 509, 510, 511)},
    **{f"F{n}": "interference sources and routes" for n in (603, 604, 605, 606)},
    **{f"F{n}": "filters and EMC tests" for n in (607, 608, 609, 610, 611, 612)},
    **{f"F{n}": "home and mobile EMC" for n in (613, 614, 615, 616)},
    **{f"F{n}": "contacts and logs" for n in (701, 702, 703, 704, 705, 706, 707)},
    **{f"F{n}": "exam band plans" for n in (708, 709, 710, 711, 712, 713)},
    **{f"F{n}": "repeaters and digital operation" for n in (714, 715, 716, 717, 718, 719, 720)},
    **{f"F{n}": "electrical protection" for n in (801, 803, 804, 805, 806)},
    **{f"F{n}": "radio frequency hazards" for n in (808, 809, 810, 811, 812)},
    **{f"F{n}": "mast and field safety" for n in (813, 815, 816, 817)},
}
