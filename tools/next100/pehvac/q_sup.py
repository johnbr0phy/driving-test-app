from math import log10, sqrt

Q = [
    ("Which result from an ASHRAE 52.2 duct filter test describes particle capture across size bands?", "Minimum efficiency reporting value", ["Clean air delivery rate", "Air changes per hour", "Rated airflow at final resistance"], "The standard reports particle capture as MERV. Clean air delivery rate combines airflow and removal efficiency for a particular pollutant in a portable cleaner.", "F192 EPA Residential Air Cleaners, Executive Summary and Fibrous Media Air Filters, pp. 19-20"),
    ("Four independent rooftop units each produce 61 dB at a receiver. What combined level reaches it?", "67 dB at the receiver", ["64 dB at the receiver", "73 dB at the receiver", "65 dB at the receiver"], "Add 10 log₁₀(4), about 6 dB, to the level from one unit. Doubling the source count twice adds about 3 dB each time.", "F197 UFC 3-450-01 A-2.2.2, equation A-3"),
    ("An undamped mount on a rigid base resonates at 10 Hz. Which pump speed isolates once-per-revolution forcing?", "1,200 rpm", ["600 rpm", "750 rpm", "480 rpm"], "Isolation requires a forcing-to-natural frequency ratio above about 1.41. At 1,200 rpm the ratio is 20 / 10 = 2. At 600 rpm the mount is at resonance.", "F203 UFC 3-450-01 A-11 and figure A-2"),
    ("A $10,000 compressor replacement is due in four years. At 6% annual discount, what is its present cost?",
     "$7,921 today",
     ["$8,852 today", "$7,600 today", "$8,224 today"],
     "Divide the future cost by 1.06 raised to the fourth power. Multiplying by this factor compounds forward instead of discounting.",
     "F206 NIST HB 135e2025 section 3.2.1"),
    ("A balanced three-phase motor draws 20 A at 460 V line-to-line and 0.85 power factor. What real power enters?", "13.5 kW input", ["15.9 kW input", "7.8 kW input", "23.5 kW input"], "Real input is √3 × 460 × 20 × 0.85 / 1,000 = 13.5 kW. Omitting power factor gives the apparent power in kVA.", "F211 DOE Determining Electric Motor Load and Efficiency, equation 1"),
    ("Why can current alone overstate shaft load on a lightly loaded induction motor?",
     "Excitation still draws appreciable amperage",
     ["Rotor speed falls in proportion to load", "Power factor approaches unity at idle", "Slip increases as shaft demand falls"],
     "The motor still draws reactive current to establish its magnetic field. At light load this makes current a poor proportional measure of useful shaft output.",
     "F216 DOE Determining Electric Motor Load and Efficiency, Line Current Measurements, figure 3"),
    ("Before upgrading to a higher MERV filter, which check best addresses the risk of insufficient airflow?",
     "Check fan pressure against total resistance",
     ["Check motor efficiency against nameplate power", "Check filter capture at design face velocity", "Check duct velocity against the noise limit"],
     "The new filter can change system resistance. Verify that the fan can still supply the required flow at the new operating point.",
     "F196 EPA What is a MERV rating, upgrade guidance, DOE Fan section 1, system characteristics"),
    ("A fan plus independent background measures 70 dB. Background alone measures 65 dB. What level comes from the fan?", "68.3 dB from the fan", ["67.5 dB from the fan", "71.2 dB from the fan", "69.5 dB from the fan"], "Subtract the linear contributions before taking the logarithm. The fan level is 10 log₁₀(10^7 − 10^6.5), about 68.3 dB. Averaging the two readings instead gives 67.5 dB.", "F198 UFC 3-450-01 A-2.3 and A-3.1, decibel subtraction"),
    ("Replacing 600 ft² of ceiling raises absorption coefficient from 0.10 to 0.65 at 500 Hz. How much absorption is added?", "330 sabins at 500 Hz", ["390 sabins at 500 Hz", "450 sabins at 500 Hz", "60 sabins at 500 Hz"], "Subtract the old absorption from the new. The net increase is 600 × (0.65 − 0.10) = 330 sabins. Counting the new finish alone gives 390 sabins.", "F202 UFC 3-450-01 C-3.1 and C-3.2"),
    ("Chiller A costs $180,000 and uses 420,000 kWh a year. Chiller B costs $252,000, uses 350,000 kWh and needs $1,500 more service each year. Power costs $0.12/kWh. The 15-year uniform present value factor is 9.712. Which chiller has the lower life-cycle cost?",
     "Chiller A, by $4,987",
     ["Chiller A, by $12,919", "Chiller B, by $9,581", "Chiller B, by $31,500"],
     "Chiller B saves 70,000 × $0.12 = $8,400 of energy but costs $1,500 more to service, a net $6,900 a year. Its present value is 6,900 × 9.712 = $67,013. The extra price is $72,000, so chiller A is cheaper by $4,987. Without discounting, B would wrongly win by $31,500.",
     "F207 NIST HB 135e2025 section 3.2.2.1"),
    ("Power factor improves from 0.72 to 0.90 at constant real power and line voltage. What happens to balanced line current?", "It decreases by 20%", ["It increases by 25%", "It decreases by 18%", "It increases by 18%"], "Current varies inversely with power factor. The new current is 0.72 / 0.90 = 0.80 times the old value, so it falls by 20%.", "F212 DOE Determining Electric Motor Load and Efficiency, equation 1"),
    ("A six-pole induction motor runs at 1,164 rpm on 60 Hz power. What is its slip in rpm?", "36 rpm below synchronous speed", ["64 rpm below synchronous speed", "636 rpm below synchronous speed", "264 rpm below synchronous speed"], "Synchronous speed is 120 × 60 / 6 = 1,200 rpm. The difference from actual speed is 36 rpm. Using four poles would give a 1,800 rpm reference.", "F217 DOE Determining Electric Motor Load and Efficiency, The Slip Method, table 1"),
    ("Under EPA's MERV comparison, what minimum average capture does MERV 13 indicate for 1 to 3 micrometer particles?", "85% average capture", ["50% average capture", "65% average capture", "90% average capture"], "EPA lists 85% in the middle band for MERV 13. Its 50% figure is for the smaller 0.3 to 1 micrometer band, and 90% applies to the larger band.", "F194 EPA What is a MERV rating, comparison table, row 13"),
    ("A free-field point source measures 76 dB at 20 ft. What level reaches 80 ft?", "64 dB at 80 ft", ["70 dB at 80 ft", "58 dB at 80 ft", "52 dB at 80 ft"], "The distance doubles twice. With geometric spreading alone the sound pressure level falls about 6 dB per doubling, giving 76 − 12 = 64 dB.", "F199 UFC 3-450-01 C-8.1.1, distance"),
    ("A linear spring mount resonates at 4.4 Hz. If static deflection quadruples under unchanged load, what frequency results?", "2.2 Hz natural frequency", ["1.1 Hz natural frequency", "8.8 Hz natural frequency", "17.6 Hz natural frequency"], "Natural frequency varies inversely with the square root of static deflection. Four times the deflection therefore halves the frequency.", "F204 UFC 3-450-01 A-12.2, equation A-18"),
    ("Present costs total $97,000. A future $12,000 net residual has discount factor 0.68. What life-cycle cost results?",
     "$88,840 present cost",
     ["$85,000 present cost", "$105,160 present cost", "$93,160 present cost"],
     "The residual is a credit worth 12,000 × 0.68 = $8,160 today. Subtract it from the $97,000 cost total. Subtracting its future amount would overstate the credit.",
     "F208 NIST HB 135e2025 sections 4.5.3 and 6.1.2"),
    ("A 30 hp motor runs at rated shaft output and 90% efficiency. What electrical input is required?", "24.9 kW at full load", ["22.4 kW at full load", "20.1 kW at full load", "33.3 kW at full load"], "Convert shaft horsepower to kW, then divide by efficiency. The input is 30 × 0.7457 / 0.90 = 24.9 kW. The shaft delivers about 22.4 kW.", "F213 DOE Determining Electric Motor Load and Efficiency, equation 2"),
    ("Synchronous and full-load speeds are 1,800 and 1,740 rpm. At rated voltage and 1,764 rpm, what approximate load does slip indicate?",
     "60% of rated load",
     ["40% of rated load", "98% of rated load", "67% of rated load"],
     "Measured slip is 36 rpm and rated slip is 60 rpm. Their ratio estimates load at 60%. Dividing measured speed by synchronous speed gives speed fraction instead.",
     "F218 DOE Determining Electric Motor Load and Efficiency, equation 5 and accuracy discussion"),
    ("At EPA's HEPA benchmark for 0.3 micrometer particles, how many of 100,000 test particles could penetrate at most?", "30 particles", ["300 particles", "3 particles", "3,000 particles"], "At least 99.97% capture leaves at most 0.03% penetration. Multiplying 100,000 by 0.0003 gives 30. This HEPA benchmark is separate from the MERV rating scale.", "F195 EPA What is a HEPA filter, EPA What is a MERV rating, HEPA note"),
    ("Octave bands at 125, 250 and 500 Hz measure 49, 48 and 39 dB. Their NC limits are 50, 44 and 40 dB. Which treatment achieves compliance across these bands?",
     "Cut the three bands by 1, 4 and 1 dB respectively",
     ["Cut the three bands by 4, 1 and 1 dB respectively", "Cut the three bands by 2, 2 and 2 dB respectively", "Cut the three bands by 1, 1 and 4 dB respectively"],
     "Compare each band with its own limit. The middle band is 48 − 44 = 4 dB high. Both neighbours already meet their limits and extra attenuation there cannot offset the middle band.",
     "F200 UFC 3-450-01 section 3-2.3"),
    ("A mount transmits 45 lbf from a 300 lbf oscillating drive force. What isolation efficiency does this represent?",
     "85% isolation efficiency",
     ["75% isolation efficiency", "80% isolation efficiency", "95% isolation efficiency"],
     "Force transmissibility is 45 / 300 = 0.15. Isolation efficiency is the fraction kept from the support, or 1 − 0.15 = 85%.",
     "F205 UFC 3-450-01 A-11 and A-11.1"),
    ("A fan draws 20 kW for 4,000 hours a year. An $18,500 speed drive would run it 1,000 hours at full flow, 2,000 at 80% and 1,000 at 60%. Duct resistance is purely quadratic, and efficiencies stay constant. At $0.15/kWh, what is the simple payback?",
     "3.5 years",
     ["4.5 years", "7.7 years", "1.5 years"],
     "Power falls with the cube of flow, so the drive uses 20 × (1,000 + 2,000 × 0.512 + 1,000 × 0.216) = 44,800 kWh instead of 80,000. The 35,200 kWh saved is worth $5,280 a year. Payback is 18,500 / 5,280 = 3.5 years. Scaling power directly with flow gives 7.7 years.",
     "F209 NIST HB 135e2025 sections 6.4 and 6.4.1 and F167 DOE Fan section 1, fan laws and system curve"),
    ("Motor input drops from 28 to 25 kW at unchanged shaft load. Over 3,600 annual hours, what energy is saved?",
     "10,800 kWh per year",
     ["9,800 kWh per year", "100,800 kWh per year", "9,000 kWh per year"],
     "The input difference is 3 kW. Multiply this reduction by annual running hours. The new motor's full annual consumption is 90,000 kWh.",
     "F214 DOE Determining Electric Motor Load and Efficiency, equation 2 and motor efficiency definition"),
    ("A motor draws 15 kW and sends 13.5 kW through a shaft outside the room. What heat remains locally from the motor?",
     "1.5 kW in the room",
     ["13.5 kW in the room", "1.0 kW in the room", "2.5 kW in the room"],
     "The shaft carries 13.5 kW out of the room. Only the 15 − 13.5 = 1.5 kW of motor losses enter the local heat balance.",
     "F215 DOE Determining Electric Motor Load and Efficiency, efficiency definition, EP85 lines 20-26"),
]

CHECKS = [
    (61+2*3, 67),  # F197
    (round(10000/1.06**4), 7921),  # F206
    (round(3**.5*460*20*.85/1000,1), 13.5),  # F211
    (round(600*(.65-.10)), 330),  # F202
    (round((1-.72/.9)*100), 20),  # F212
    (120*60/6-1164, 36),  # F217
    (76-2*6, 64),  # F199
    (4.4/4**.5, 2.2),  # F204
    (round(97000-12000*.68), 88840),  # F208
    (round(30*.7457/.9,1), 24.9),  # F213
    (round(100*(1800-1764)/(1800-1740)), 60),  # F218
    (round(100000*(1-.9997)), 30),  # F195
    (round(100*(1-45/300)), 85),  # F205
    ((28-25)*3600, 10800),  # F214
    (15-13.5, 1.5),  # F215
    (round(252000-180000-((420000-350000)*.12-1500)*9.712), 4987),  # SUP-010 F207
    (round(18500/(20*(4000-(1000+2000*.8**3+1000*.6**3))*.15),1), 3.5),  # SUP-022 F209
]


CHECKS.extend([
    (round(10*log10(10**7 - 10**6.5), 1), 68.3),  # F198
    (round(60*10*sqrt(2), 2), 848.53),  # F203 isolation threshold in rpm
])
