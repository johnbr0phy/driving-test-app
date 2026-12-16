from math import exp, hypot, sqrt

Q = [
    (
        "A platinum RTD scales linearly from 100 Ω at 0°C to 138 Ω at 100°C. How does 122.8 Ω compare with a 50°C target?",
        "10.0°C above target",
        ["10.0°C below target", "22.8°C above target", "22.8°C below target"],
        "The calibration slope is (138 - 100)/100 = 0.38 Ω per degree Celsius. The resistance increase is 22.8 Ω, giving 22.8/0.38 = 60°C, or 10°C above target. The resistance change in ohms cannot be read directly as degrees.",
        "F169 DOE Instrumentation IC-01, p. 2, RTD Construction and Fig. 1",
    ),
    (
        "A negative feedback loop has forward gain 6 and sensor gain 0.25. What is its reference-to-output gain?",
        "2.40",
        ["1.50", "0.40", "4.00"],
        "The loop product is 6(0.25) = 1.5. Divide forward gain by one plus this product to get 6/2.5 = 2.40. Using 1/2.5 gives the gain from reference to error.",
        "F172 Zywno 1.6.3, Fig. 1-19 and Eq. 1-20",
    ),
    (
        "A continuous-time servo has poles at -3 ± 5j per second. How does this mode behave?",
        "Decays while oscillating at 5 rad/s",
        [
            "Grows while oscillating at 5 rad/s",
            "Decays while oscillating at 3 rad/s",
            "Grows while oscillating at 3 rad/s",
        ],
        "The negative real part gives an envelope proportional to exp(-3t). The imaginary part sets the oscillation frequency at 5 rad/s. Using 3 rad/s confuses the decay rate with the oscillation frequency.",
        "F175 Zywno 2.2, Fig. 2-1",
    ),
    (
        "An uncompensated thermocouple has constant sensitivity +40 µV/°C. Only the reference warms by 9°C. What voltage change results?",
        "Decreases by 360 µV",
        [
            "Increases by 360 µV",
            "Decreases by 36 µV",
            "Increases by 36 µV",
        ],
        "The output depends on measuring temperature minus reference temperature. Warming the reference reduces that difference by 9°C, so the signal changes by -9(40) = -360 µV. Warming the measuring junction would reverse the sign.",
        "F170 DOE Instrumentation IC-01, p. 6, Thermocouple Operation and Fig. 6",
    ),
    (
        "A delay-free first-order sensor sees a step from steady 20°C to 90°C. What reading follows one time constant?",
        "64.2°C",
        ["44.2°C", "55.0°C", "45.8°C"],
        "The sensor completes 1 - exp(-1), about 63.2% of the 70°C change. Its reading is 20 + 0.632(70) = 64.2°C. The rise alone is 44.2°C.",
        "F176 Zywno 6.1, Eq. 6-2",
    ),
    (
        "A gauge's rounding error is uniform from -0.30 to +0.30 mm. What standard uncertainty does rounding contribute?",
        "0.173 mm",
        ["0.300 mm", "0.346 mm", "0.100 mm"],
        "For a rectangular distribution, divide the half-width by the square root of three. This gives 0.30/√3 = 0.173 mm. Using the full 0.60 mm range doubles the result.",
        "F180 NIST TN 1297 Appendix A.5, Eqs. A-6 and A-7",
    ),
    (
        "At constant liquid level and density, closed-tank vapor pressure rises 20 kPa. What changes reach the dry-leg transmitter?",
        "Lower port +20 kPa, reference port +20 kPa",
        [
            "Lower port +20 kPa, reference port unchanged",
            "Lower port unchanged, reference port +20 kPa",
            "Lower port unchanged, reference port unchanged",
        ],
        "The vapor pressure increase reaches the lower tap through the liquid and the reference port through the dry leg. The equal pressure increments cancel, leaving the same hydrostatic differential. Treating the reference as atmospheric would give a false level rise.",
        "F171 DOE Instrumentation IC-03, p. 8, Fig. 10",
    ),
    (
        "A stable unity negative feedback loop has open-loop transfer 5/[s(s+4)]. What steady values follow an 8 mm step?",
        "Output 8 mm, error 0 mm",
        ["Output 0 mm, error 8 mm", "Output 6.4 mm, error 1.6 mm", "Output 4.4 mm, error 3.6 mm"],
        "The open loop contains an uncancelled integrator, giving infinite DC gain. In this stable loop the output settles at 8 mm, so the reference minus output tends to zero. Using 8 mm confuses displacement with error.",
        "F173 Zywno 5.2.1, Eq. 5-7 and Table 5-1",
    ),
    (
        "For clearance y=2x-b with independent standard uncertainties u(x)=1.5 µm and u(b)=4 µm, what is u(y)?",
        "5.00 µm",
        ["7.00 µm", "4.27 µm", "1.00 µm"],
        "The sensitivity to x doubles its uncertainty contribution to 3 µm. The independent contributions combine as √(3² + 4²) = 5 µm. The minus sign on b disappears when its sensitivity is squared.",
        "F178 NIST TN 1297 Appendix A.3, Eq. A-3",
    ),
    (
        "Linear blocks 5/(s + 2) and 2/(s + 4) operate in cascade. Which transfer describes the pair?",
        "10/(s² + 6s + 8)",
        [
            "7/(s² + 6s + 8)",
            "10/(s² + 8s + 6)",
            "7/(s² + 8s + 6)",
        ],
        "The first block's output drives the second, so multiply the two transfers. The numerator is 5 x 2 = 10 and the denominator is (s + 2)(s + 4) = s² + 6s + 8. Adding the gains would give the wrong numerator.",
        "F174 Zywno 1.6.1, Fig. 1-17",
    ),
    (
        "A 1,000 rpm step from rest peaks at 1,080 rpm and settles at 900 rpm. What is percent overshoot?",
        "20.0%",
        ["8.0%", "18.0%", "16.7%"],
        "Measure the peak above the final output, giving 1,080 - 900 = 180 rpm. Divide by the final 900 rpm to get 20%. Using the commanded speed as both baseline and denominator gives 8%.",
        "F177 Zywno 4.3.1, Eq. 4-2 and Fig. 4-2",
    ),
    (
        "A shaft diameter is 24.000 mm with combined standard uncertainty 0.012 mm. Which interval uses coverage factor 2?",
        "23.976 to 24.024 mm",
        [
            "23.988 to 24.012 mm",
            "23.994 to 24.006 mm",
            "23.952 to 24.048 mm",
        ],
        "Expanded uncertainty is 2(0.012) = 0.024 mm. Apply this amount on each side of 24.000 mm. Treating 0.024 mm as the full width gives only one standard uncertainty on each side.",
        "F179 NIST TN 1297 section 6.1",
    ),
]

CHECKS = [
    (round((122.8-100)*100/(138-100), 1), 60),
    (6/(1+6*0.25), 2.40),
    (-9*40, -360),
    (round(20+(90-20)*(1-exp(-1)), 1), 64.2),
    (round(0.30/sqrt(3), 3), 0.173),
    (20 - 20, 0),
    (hypot(2*1.5, -4), 5),
    ((5*2, 2+4, 2*4), (10, 6, 8)),
    ((1080-900)/900*100, 20),
    ((round(24-2*0.012,3), round(24+2*0.012,3)), (23.976,24.024)),
]
