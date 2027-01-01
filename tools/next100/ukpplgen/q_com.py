Q = [
    (
        "Conventional AM voice occupies 6 kHz. For the same audio bandwidth, how much spectrum does SSB voice occupy?",
        "About 3 kHz",
        ["About 1.5 kHz", "About 6 kHz", "About 12 kHz"],
        "Each sideband carries the audio information. Sending one sideband instead of two halves the occupied bandwidth to about 3 kHz.",
        "F211 FAA-H-8083-31B p. 11-35",
    ),
    (
        "A conventional VHF transceiver's push-to-talk switch sticks closed. Why might incoming calls disappear?",
        "Transmission disables the receiver",
        ["Squelch rises with microphone level", "The aerial switches to standby", "The headset disconnects from the panel"],
        "The set cannot receive while transmitting. A stuck switch keeps the transmit circuit active and blocks reception on that set.",
        "F212 FAA-H-8083-31B p. 11-36",
    ),
    (
        "After descending behind a ridge, a pilot loses direct VHF contact. Which property explains this?",
        "Dependence on radio line of sight",
        ["Dependence on ionospheric refraction", "Loss of ground-wave coverage", "Change in transmitter polarisation"],
        "Direct VHF normally needs a clear radio path between aerials. A ridge can obstruct that path at lower altitude.",
        "F207 FAA-H-8083-31B p. 11-31",
    ),
    (
        "Which cockpit unit selects among several radio receivers for the pilot's headset?",
        "Audio panel",
        ["Intercom switch", "Squelch control", "Frequency selector"],
        "An audio panel brings several communication and navigation radio sources together. It lets the pilot choose which to hear.",
        "F213 FAA-H-8083-31B p. 11-28 + FAA-H-8083-31B p. 11-30",
    ),
    (
        "How can an HF voice signal reach an aircraft beyond the radio horizon?",
        "Refraction in the ionosphere",
        ["Reflection from the tropopause", "Diffraction at the receiving aerial", "Refraction in the ground layer"],
        "The ionosphere can bend HF radio waves back towards Earth. This sky wave can reach far beyond direct line of sight.",
        "F208 FAA-H-8083-31B p. 11-30 + FAA-H-8083-31B p. 11-31",
    ),
    (
        "What does the microphone signal vary on an aircraft AM voice carrier?",
        "Wave amplitude",
        ["Carrier frequency", "Phase angle", "Wave polarisation"],
        "The voice signal changes the strength of the carrier wave. Changing carrier frequency would be frequency modulation.",
        "F214 FAA-H-8083-31B p. 11-31",
    ),
    (
        "What can cause a noticeable delay on an otherwise clear satellite voice link?",
        "Long signal travel path",
        ["Low receiver gain", "Aerial misalignment", "Narrow audio bandwidth"],
        "The signal travels to the satellite and back. The travel time over that distance can produce a noticeable delay.",
        "F209 FAA ETM communications v2.1 p. 13 section 3.1.3.2",
    ),
    (
        "What angle between two linear aerial polarisations gives the strongest direct signal, other factors equal?",
        "0°",
        ["30°", "45°", "90°"],
        "Reception is strongest when the transmitting and receiving aerials share the same polarisation. This corresponds to zero angular difference.",
        "F215 FAA-H-8083-31B p. 11-38",
    ),
]

CHECKS = [(6 / 2, 3)]
