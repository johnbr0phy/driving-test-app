Q = [
    # Form 1
    (
        "A linear system has just two eigenvalues, −0.4 ± 3i per second. What natural response follows?",
        "Decaying oscillations at 3 rad/s", ["Growing oscillations at 3 rad/s", "Decaying oscillations at 0.4 rad/s", "Growing oscillations at 0.4 rad/s"],
        "The imaginary part sets the angular frequency at 3 rad/s. The negative real part gives exponential decay of the amplitude.",
        "F173 Woolf 10.4 eigenvalues with negative real part",
    ),
    (
        "A heater adjusts steam flow as inlet temperature changes, before the outlet temperature moves. Which strategy uses that inlet measurement?",
        "Feedforward compensation", ["Direct feedback control", "Split-range control", "Cascade compensation"],
        "Inlet temperature is a measured disturbance to the heater. Feedforward control anticipates its effect, while outlet feedback reacts to measured deviation.",
        "F177 Woolf 11.2 objective of feedforward control",
    ),
    # Form 2
    (
        "A proportional controller has bias 55% and gain −2.5. What output follows a signed error of +6 percentage points?",
        "40.0% output", ["70.0% output", "52.6% output", "57.4% output"],
        "The controller adds gain times error to its bias. The negative gain gives 55 − 2.5 × 6 = 40%, while reversing its sign would give 70%.",
        "F174 Woolf 9.2 proportional control, equation 1",
    ),
    (
        "In a temperature-flow cascade, the fast flow loop moves a valve. What should the temperature controller send?",
        "A target flow rate", ["A target valve position", "A measured flow rate", "A measured valve position"],
        "The primary temperature controller supplies the secondary loop's setpoint. The flow controller compares this target with actual flow and drives the valve.",
        "F178 Woolf 11.3 conditions for cascade control",
    ),
    # Form 3
    (
        "A valve stays fully open after the error reverses. The controller's accumulated error is large. What explains the delay?",
        "Integral windup", ["Derivative filtering", "Proportional offset", "Feedforward correction"],
        "While the valve is at its limit, the integral term can continue to build. Reversing the error takes time to unwind that contribution.",
        "F175 Woolf 9.6 integrator windup",
    ),
    ("A ratio controller holds water to syrup at 5 to 4. Syrup flows at 144 kg/h. What water setpoint follows?",
     "180.0 kg/h",
     ["115.2 kg/h", "160.0 kg/h", "216.0 kg/h"],
     "Each of the four syrup parts represents 144/4 = 36 kg/h. Water takes five parts, or 180 kg/h. Using nine parts as the denominator would treat 144 kg/h as total flow.",
     "F179 Woolf 11.4 controlled stream setpoint"),
    # Form 4
    (
        "Which PID component most strongly amplifies rapid fluctuations in a noisy sensor signal?",
        "Derivative term", ["Integral term", "Proportional term", "Constant output bias"],
        "The derivative responds to the rate of change, so rapid fluctuations can produce large swings in the output. Filtering the derivative term can reduce this effect.",
        "F176 Woolf 9.6 derivative control limitations",
    ),
    ("A linear platinum RTD reads 100 Ω at 0°C and 138.5 Ω at 100°C. What resistance indicates 80°C?",
     "130.8 Ω",
     ["107.7 Ω", "123.1 Ω", "148.1 Ω"],
     "The linear model gives a slope of (138.5 − 100)/100 = 0.385 Ω/°C. Add 80 × 0.385 to the 100 Ω baseline to get 130.8 Ω.",
     "F180 Woolf 3.2 RTD operation, equation 1"),
]

CHECKS = [
    (55-2.5*6, 40),  # F174
    (144*5/4, 180),  # F179
    (round(100+(138.5-100)/100*80,1), 130.8),  # F180
]
