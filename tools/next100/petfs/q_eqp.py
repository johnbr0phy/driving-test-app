"""Original PE Mechanical TFS practice. Fluid Equipment and Distribution Systems."""

from math import pi, sqrt, log10

Q = [
    # Form 1
    (
        'A valve has K=3 at 2 m/s and an elbow K=0.8 at 5 m/s. What combined head loss results?',
        '1.63 m',
        ['0.77 m', '4.84 m', '0.51 m'],
        'Weight each coefficient by its own local velocity squared. The total loss is (3 × 2² + 0.8 × 5²)/(2 × 9.81) = 1.63 m.',
        'F053 HI 3.B, Eq 3.B.1',
    ),
    (
        'A process branch draws from a common loop. Which valve should throttle the branch to protect minimum loop pressure?',
        'Pressure-sustaining valve sensing the inlet',
        ['Pressure-reducing valve sensing the outlet', 'Flow-control valve holding branch demand', 'Check valve preventing reverse circulation'],
        'The protected pressure is upstream of the branch valve. A pressure-sustaining valve restricts forward flow when necessary to preserve that inlet pressure.',
        'F057 EPA Network 3, Valves, PRV and PSV',
    ),
    ("A pipe bore increases from 4 to 5 inches. At unchanged flow, length and Darcy factor, what percentage of the original head loss remains?",
     "32.8%",
     ["41.0%", "51.2%", "59.0%"],
     "At fixed flow, velocity squared varies inversely with diameter to the fourth power. Darcy's length-to-bore term adds another inverse power, so the remaining loss is (4/5)⁵ = 32.8%.",
     "F061 HI 3.A, Eq 3.A.1"),
    ("A pump transfers SG 0.80 oil from an open sump into a 20 psig tank 35 ft higher. Use 2.31 ft of water per psi. What static head is required?",
     "92.8 ft of oil",
     ["81.2 ft of oil", "72.0 ft of oil", "22.8 ft of oil"],
     "The tank pressure adds 20 × 2.31/0.80 = 57.75 ft of oil. Add the free surface rise of 35 ft to obtain 92.8 ft of oil before friction.",
     "F064 HI 1.A, Eqs 1.A.1-3"),
    ("Parallel branches lose head as 4Q² and 9Q² with Q in L/s. How does 15 L/s split, in that order?",
     "9 L/s and 6 L/s",
     ["6 L/s and 9 L/s", "7.5 L/s and 7.5 L/s", "8.3 L/s and 6.7 L/s"],
     "Equal head losses require 2Q₁ = 3Q₂. The 3-to-2 flow ratio splits the total into 9 and 6 L/s. Using the resistances directly would exaggerate the difference.",
     "F066 EPA Network 12, Eqs 12.1-4"),
    (
        'A pump delivers 900 gpm of SG 1.15 brine against 140 ft at 78% efficiency. What shaft horsepower is required?',
        '46.9 hp',
        ['40.8 hp', '36.6 hp', '28.5 hp'],
        'Hydraulic horsepower equals 900 × 140 × 1.15/3960. Divide by 0.78 for 46.9 hp at the shaft. Motor efficiency would enter an electrical input calculation.',
        'F072 HI 1.B, Eqs 1.B.3-5',
    ),
    (
        'Pump head is 54−0.02Q² m and system head is 18+0.01Q² m for Q in L/s. What flow establishes equilibrium?',
        '34.6 L/s',
        ['60.0 L/s', '42.4 L/s', '52.0 L/s'],
        'The available and required heads coincide at the operating point. Collecting the flow terms gives 0.03Q² = 36, with positive solution 34.6 L/s.',
        'F075 HI 1.C, Operating point and EPA Network 12, Eq 12.2',
    ),
    (
        'A pump sits 2.0 m above the surface of an open sump at 95.0 kPa barometric pressure. The water has density 988 kg/m³ and vapor pressure 12.3 kPa. Suction loss is 0.0010Q² m and required NPSH is 2.0+0.0015Q² m, with Q in L/s. What maximum flow preserves a 0.6 m NPSH margin?',
        '39.7 L/s',
        ['45.6 L/s', '42.6 L/s', '51.2 L/s'],
        'Net surface pressure head is (95.0 − 12.3) × 1000/(988 × 9.81) = 8.533 m. After the 2.0 m lift, available NPSH is 6.533 − 0.0010Q² m. Set this equal to 2.0 + 0.6 + 0.0015Q², so Q² = 3.933/0.0025 = 1573 and Q = 39.7 L/s. Leaving out vapor pressure overstates the limit at 45.6 L/s.',
        'F078 HI 1.D, Eq 1.D.6 and HI 1.A, Eqs 1.A.3-6 and F079 HI NPSH Margin',
    ),
    (
        'A fan moves 14 m³/s with 800 Pa static rise and 150 Pa velocity pressure rise. At 18 kW shaft power, what is total efficiency?',
        '73.9%',
        ['62.2%', '50.6%', '11.7%'],
        'Total pressure rise includes both contributions, giving 950 Pa. Air power is 14 × 950 = 13,300 W. Divide by 18,000 W to obtain 73.9%.',
        'F082 DOE Fans, Introduction, Fan Efficiency, Fig 2-28',
    ),
    (
        'An adiabatic air compressor has pressure ratio 4, inlet total temperature 290 K and isentropic efficiency 82%. With k=1.4 and cp=1.005 kJ/(kg·K), what specific input is needed?',
        '172.7 kJ/kg',
        ['141.6 kJ/kg', '116.1 kJ/kg', '263.4 kJ/kg'],
        'The ideal temperature rise is 290[4^(0.4/1.4) − 1]. Multiply by cp and divide by 0.82 for the actual input of 172.7 kJ/kg.',
        'F086 NASA Compressor, work relation',
    ),
    (
        'A converging air nozzle exhausts from 600 kPa absolute to 250 kPa absolute. For k=1.4, how will reducing back pressure to 180 kPa affect ideal flow?',
        'Mass flow stays fixed with a sonic exit',
        ['Mass flow increases with a sonic exit', 'Mass flow stays fixed with a supersonic exit', 'Mass flow increases with a subsonic exit'],
        'The critical back pressure is 600(2/2.4)^3.5, about 317 kPa. Both discharge pressures are below it. The converging nozzle already operates at its sonic limit for fixed reservoir conditions.',
        'F092 NASA Isentropic, Eq 6, NASA Choking, sonic condition',
    ),
    ("An adiabatic nozzle drops enthalpy by 45 kJ/kg from an inlet speed of 100 m/s. What exit speed results?",
     "316 m/s",
     ["300 m/s", "235 m/s", "332 m/s"],
     "Add twice the enthalpy drop in J/kg to the inlet speed squared. The exit speed is √(100² + 2 × 45000) = 316 m/s.",
     "F094 Yan 5.5, nozzle and diffuser"),
    # Form 2
    ("A fitting has K=2.4 in a 3 inch bore. For Darcy f=0.020, what straight length gives equal loss?",
     "30.0 ft",
     ["33.3 ft", "20.8 ft", "28.8 ft"],
     "Equate K to fL/D at the same velocity. Using D = 3/12 ft, the equivalent length is 2.4 × 0.25/0.020 = 30.0 ft.",
     "F054 HI 3.B, Eq 3.B.2"),
    (
        'A valve must pass 120 gpm of SG 0.81 liquid at a 9 psi drop. For turbulent nonchoked flow with matching pipes, what Cv is required?',
        '36.0',
        ['40.0', '44.4', '400.0'],
        'Solve the ordinary liquid sizing equation for Cv. Flow times √(SG/ΔP) gives 120 × √(0.81/9) = 36.0 with US gpm and psi.',
        'F056 Swagelok MS-06-84 pp 2 and 5, constants table',
    ),
    (
        'Doubling flow raises a fully developed oil stream from Re=700 to 1400. What changes in the same round pipe?',
        'Darcy factor halves and head loss doubles',
        ['Darcy factor holds and head loss quadruples', 'Darcy factor halves and head loss quadruples', 'Darcy factor doubles and head loss doubles'],
        'Both states are laminar, so 64/Re falls by half. The velocity squared term increases fourfold, leaving twice the original loss.',
        'F062 HI 3.A, Eqs 3.A.1 and 3.A.5',
    ),
    (
        'Two consecutive water mains each lose 6 ft at 200 gpm with quadratic resistance. A 300 gpm inlet supplies a 100 gpm midpoint draw. What is the total loss?',
        '19.5 ft',
        ['27.0 ft', '12.0 ft', '15.0 ft'],
        'The upstream main carries 300 gpm and loses 6(300/200)² = 13.5 ft. After withdrawal the second main carries 200 gpm, adding 6 ft for 19.5 ft overall.',
        'F067 EPA Network 12, Eqs 12.3-4',
    ),
    (
        'A fan develops 1200−15Q² Pa and its duct system needs 25Q² Pa, with Q in m³/s. A damper holds the flow at 4 m³/s. With 70% fan efficiency in both cases, what shaft power would be saved by slowing the fan to deliver the same flow undamped?',
        '3.20 kW',
        ['2.24 kW', '4.57 kW', '1.57 kW'],
        'At 4 m³/s the damped fan develops 1200 − 15 × 16 = 960 Pa, while the ducts need only 25 × 16 = 400 Pa. Slowing the fan removes the 560 Pa lost across the damper. The shaft power saved is 560 × 4/0.70 = 3200 W, or 3.20 kW. The 2.24 kW of air power alone leaves out the fan efficiency.',
        'F070 DOE Fans, Introduction, Airflow Control Devices and HI 1.A, Eq 1.A.7',
    ),
    (
        'A centrifugal pump slows from 1800 to 1500 rpm. With fixed impeller, liquid and efficiency, how do corresponding head and power change?',
        'Head falls 31% and power falls 42%',
        ['Head falls 17% and power falls 31%', 'Head falls 31% and power falls 17%', 'Head falls 42% and power falls 31%'],
        'Use the speed ratio 1500/1800. The retained head is its square and retained power is its cube. Subtract these fractions from one to obtain the reductions.',
        'F074 HI 1.B, Eq 1.B.6, affinity rules',
    ),
    (
        'Two identical pumps in parallel each produce 60−0.04q² m. The system needs 20+0.015Q² m. For branch flow q and total Q in L/s, what is Q?',
        '40.0 L/s',
        ['27.0 L/s', '33.8 L/s', '53.9 L/s'],
        'Each pump handles Q/2 at the shared head. Substitution gives 60 − 0.01Q² = 20 + 0.015Q², so combined delivery is 40.0 L/s.',
        'F076 HI 1.B, Parallel and Series Pump Implications, HI 1.C',
    ),
    ("A test pump shows cavitation damage despite less than 3% head loss. Which explanation best fits the evidence?",
     "Vapor bubbles formed before output fell appreciably",
     ["High outlet pressure boiled liquid at the discharge", "Bubble collapse required a lasting loss of prime", "Vapor formation required a 3% drop in speed"],
     "Local pressure at the impeller inlet can fall below vapor pressure before head drops by 3%. The resulting bubbles collapse as pressure recovers and can damage the surface.",
     "F080 HI 1.D, NPSH, Fig 1.D.6"),
    ("Pumped storage uses 80 MWh per charge. With 86% pumping and 90% generation efficiency, what energy returns per cycle?",
     "61.9 MWh",
     ["68.8 MWh", "72.0 MWh", "56.4 MWh"],
     "The upper reservoir stores 80 × 0.86 = 68.8 MWh. Generation converts 90% of that energy back to electricity, giving 61.9 MWh.",
     "F085 HI 1.A, head, USBR How Power is Computed"),
    (
        'A compressor adds 110 kJ/kg of total enthalpy to 2.5 kg/s while rejecting 40 kW. What shaft input is required?',
        '315 kW',
        ['235 kW', '275 kW', '375 kW'],
        'The stream gains 275 kW, and cooling removes another 40 kW. The shaft must supply both terms, or 315 kW.',
        'F087 Yan 5.5, steady energy equation, compressor',
    ),
    (
        'Air at Mach 1.5 has stagnation temperature 580 K. For k=1.4, what static temperature should a flow model predict?',
        '400 K',
        ['841 K', '446 K', '305 K'],
        'Stagnation temperature includes the kinetic energy contribution. Divide 580 K by 1 + 0.2 × 1.5² = 1.45 to obtain 400 K.',
        'F090 NASA Isentropic, Eq 7, Yan 5.5',
    ),
    (
        'An isentropic nozzle solver finds two Mach numbers at area ratio 2. Which input identifies the physically relevant solution?',
        'Flow branch set by throat and outlet conditions',
        ['Upstream stagnation temperature alone', 'Numerical tolerance for the area equation', 'Throat diameter at the same area ratio'],
        'The area relation has a subsonic root and a supersonic root above the critical area. The upstream flow state and imposed back pressure determine which branch is possible.',
        'F093 NASA Isentropic, Eq 9 and area-ratio discussion',
    ),
    # Form 3
    ("Water slows from 6 to 2 m/s at a sudden enlargement. With unit loss multiplier on the velocity difference, what is the irreversible loss in pressure units?",
     "8.0 kPa",
     ["16.0 kPa", "18.0 kPa", "2.0 kPa"],
     "Use the square of the speed difference for an abrupt expansion. At 1000 kg/m³, ρ(6 − 2)²/2 gives 8.0 kPa of total pressure loss. The difference of squares measures the velocity pressure change.",
     "F055 HI 3.B, Eq 3.B.3a"),
    (
        'A regulating valve is fully open, yet branch flow stays below its setpoint. Which finding explains this?',
        'Available head is less than branch demand at target flow',
        ['Supply pressure exceeds all losses at the requested flow', 'Branch resistance has fallen at a fixed supply pressure', 'Downstream pressure dropped while supply pressure held'],
        'A passive valve can dissipate surplus head. Once fully open it cannot add the pressure needed to overcome a deficit at the target flow.',
        'F058 EPA Network 3, Valves, FCV and TCV',
    ),
    ("A rough pipe has ε/D=0.004. At very high Reynolds number, what Darcy factor does the fully rough Colebrook limit predict?",
     "0.0284",
     ["0.0435", "0.0054", "0.0174"],
     "Neglect the viscous term. The reciprocal square root of the Darcy factor becomes −2 log₁₀(0.004/3.7), so the factor is 0.0284. Dividing by four would give a Fanning factor.",
     "F063 HI 3.A, Eq 3.A.2"),
    (
        'A downstream tap sits 2 m higher and reads 60 kPa lower. Water speeds increase from 2 to 6 m/s. What head is lost between taps without shaft work?',
        '2.49 m',
        ['6.49 m', '4.12 m', '5.75 m'],
        'Subtract both the elevation gain and the velocity head gain from the pressure head decrease. For water, 60/9.81 − 2 − (6² − 2²)/19.62 gives 2.49 m.',
        'F065 HI 1.A, Eqs 1.A.4-6',
    ),
    (
        'An exhaust duct leaks 285 cfm across 2400 ft² at 2 in. water. For exponent 0.65, what leakage class fits?',
        '7.6',
        ['11.9', '18.6', '5.9'],
        'Divide by 24 units of 100 ft², then by the pressure raised to 0.65. The class is 285/(24 × 2^0.65) = 7.6.',
        'F069 DOE Fans, 6, Duct Leakage, leakage class equation',
    ),
    (
        'At 1800 rpm a pump develops 50−0.020Q² m, with Q in L/s. The system requires 26+0.010Q² m. A variable-speed drive replaces the throttling valve. What pump speed delivers 20 L/s?',
        '1569 rpm',
        ['1691 rpm', '1273 rpm', '1394 rpm'],
        'The system needs 26 + 0.010 × 20² = 30 m at 20 L/s. At speed ratio r the pump curve becomes 50r² − 0.020Q². Set 50r² − 8 = 30, giving r = 0.872 and 1569 rpm. Scaling speed directly with flow gives 1273 rpm, which ignores the fixed 26 m of static head.',
        'F075 HI 1.C, Operating point and EPA Network 12, Eq 12.2 and F074 HI 1.B, Eq 1.B.6',
    ),
    (
        'Two series pumps have heads 32−0.02Q² and 28−0.01Q² m. System head is 15+0.02Q² m. What common flow Q results in L/s?',
        '30.0 L/s',
        ['34.6 L/s', '38.7 L/s', '47.4 L/s'],
        'At the same flow the pump heads add to 60 − 0.03Q² m. Equating that to 15 + 0.02Q² gives Q² = 900 and Q = 30.0 L/s.',
        'F077 HI 1.B, Parallel and Series Pump Implications, HI 1.C',
    ),
    ("At best efficiency a four-stage pump delivers 1600 gpm against 400 ft at 1800 rpm. For identical stages, what is the US total-flow specific speed?",
     "2277",
     ["805", "1138", "1610"],
     "Head per identical stage is 400/4 = 100 ft. The total-flow convention keeps all 1600 gpm, giving 1800√1600/100^0.75 = 2277.",
     "F081 HI 1.D, Eq 1.D.1"),
    (
        "A fan motor has 15% spare shaft capacity above today's load. At unchanged density and efficiency, would a 6% speed increase at corresponding flow fit?",
        'No, the shaft demand rises about 19%',
        ['Yes, the shaft demand rises about 12%', 'Yes, the shaft demand rises about 6%', 'No, the shaft demand rises about 26%'],
        'Fan shaft power scales with the speed ratio cubed. The increase is (1.06³ − 1) × 100% = 19.1%, which exceeds the spare capacity.',
        'F083 DOE Fans, Airflow Control Devices, fan laws',
    ),
    (
        'The first stage of an air compressor takes 2.0 kg/s from 98 to 300 kPa, starting at 295 K. An intercooler drops the pressure 20 kPa and delivers air at 345 K to the second stage, which discharges at 950 kPa. Both stages are 82% efficient. With cp=1.005 kJ/(kg·K) and k=1.4, what shaft power is required?',
        '626 kW',
        ['513 kW', '713 kW', '574 kW'],
        'Stage pressure ratios are 300/98 = 3.061 and 950/280 = 3.393. Raised to 0.4/1.4 less one, they give ideal temperature rises of 0.3767 and 0.4177 times the inlet temperatures. First-stage power is 2.0 × 1.005 × 295 × 0.3767/0.82 = 272.4 kW, and the second stage needs 353.3 kW from its 345 K inlet. The total is 626 kW. Omitting efficiency gives 513 kW.',
        'F086 NASA Compressor, work relation',
    ),
    (
        "A choked nozzle's throat area increases 10% and reservoir pressure increases 20% while absolute temperature rises 21%. What mass-flow increase follows?",
        '20.0%',
        ['32.0%', '9.1%', '45.2%'],
        'For the same gas and continued choking, mass flow scales with area times absolute pressure divided by the square root of temperature. The ratio is 1.10 × 1.20/√1.21 = 1.20, an increase of 20.0%.',
        'F091 NASA Choking, Eq 19 and mass flow at M=1',
    ),
    (
        'An ideal subsonic diffuser slows air from Mach 0.7 to 0.2. What happens to pressure?',
        'Static pressure rises and total pressure holds',
        ['Static pressure holds and total pressure rises', 'Static pressure falls and total pressure holds', 'Static pressure rises and total pressure falls'],
        'Isentropic diffusion preserves total pressure. As Mach number falls, the static-to-total pressure ratio increases, so static pressure rises.',
        'F095 NASA Isentropic, Eqs 1, 2, 6-7 and Yan 5.5',
    ),
    # Form 4
    ("What thrust must a blind flange resist from 180 psig in a static 8 inch bore exposed to atmosphere?",
     "9048 lbf",
     ["8172 lbf", "9787 lbf", "9964 lbf"],
     "The separating force uses the gauge pressure across the circular closure. The bore area is π × 8²/4 in², so the load is 9048 lbf before design allowances.",
     "F059 Roylance Pressure Vessels, Fig 4 and Eq 2"),
    ("A steam coil needs condensate drainage as liquid collects, without waiting for appreciable subcooling. Which mechanism meets that requirement?",
     "A float lifting a valve as the chamber fills",
     ["A bellows opening when condensate cools", "A valve triggered by a fixed steam pressure", "A thermostatic capsule actuated by heat loss"],
     "A float trap responds directly to liquid level and can discharge condensate near saturation. A thermostatic element relies on a temperature difference to operate.",
     "F060 DOE Steam, Steam System Basics pp 10-12, Steam Traps"),
    (
        'Cleaning raises Hazen-Williams C from 95 to 125. With fixed bore and flow, what percentage of loss disappears?',
        '39.8%',
        ['24.0%', '60.2%', '66.2%'],
        'Hazen-Williams loss varies with (Q/C)^1.852 at fixed geometry. The fraction saved is 1 − (95/125)^1.852, or 39.8%.',
        'F068 EPA Network 3, Table 3.1, Hazen-Williams',
    ),
    (
        'Water flows by gravity between two reservoirs with a 30 m level difference. A common pipe loses 0.012Q² m, then splits into parallel branches losing 0.0625q² and 0.160q² m, with flows in L/s. What flow passes through the lower-resistance branch?',
        '17.8 L/s',
        ['29.0 L/s', '14.5 L/s', '11.2 L/s'],
        'For a shared branch loss h, the flows are 4.0√h and 2.5√h, so the pair behaves as Q²/6.5² = 0.02367Q². The total loss is (0.012 + 0.02367)Q² = 30 m, giving Q = 29.0 L/s. The lower-resistance branch carries 4.0/6.5 of this, or 17.8 L/s.',
        'F066 EPA Network 12, Eqs 12.1-4 and F071 HI 1.A, Eq 1.A.7',
    ),
    (
        'One of two parallel pipes carrying 60 gpm each closes. At unchanged total flow, how does quadratic head loss change?',
        'It becomes four times the previous loss',
        ['It becomes twice the previous loss', 'It stays at the original pressure drop', 'It falls to one half the previous loss'],
        'The full 120 gpm passes through the remaining pipe, doubling its individual flow. Head loss therefore increases by (120/60)² = 4.',
        'F066 EPA Network 12, Eqs 12.1-4',
    ),
    (
        'A fan shaft draws 24 kW for 1500 hours and 10 kW for 2500 hours. At 90% overall drive efficiency, what electrical energy is used?',
        '67.8 MWh',
        ['61.0 MWh', '54.9 MWh', '75.6 MWh'],
        'The shaft requires 36,000 + 25,000 = 61,000 kWh. Divide by drive efficiency and convert kWh to MWh to obtain 67.8 MWh. The two operating periods have different lengths.',
        'F084 DOE Fans, 11, Calculation with Fan Curves',
    ),
    (
        'Full-speed pump head is 50−0.03Q² m. At 80% speed and Q=20 L/s, what head does affinity scaling predict?',
        '20.0 m',
        ['24.3 m', '30.4 m', '31.2 m'],
        'Read the full-speed curve at the corresponding flow of 20/0.8 = 25 L/s. The reduced head is 0.8² × (50 − 0.03 × 25²) = 20.0 m.',
        'F075 HI 1.C, Operating point and EPA Network 12, Eq 12.2',
    ),
    (
        'A project requires both 1.0 m NPSH margin and a 1.25 available-to-required ratio. At NPSHR=5.2 m, which available head is the minimum?',
        '6.50 m',
        ['6.20 m', '7.50 m', '7.75 m'],
        'The absolute criterion demands 6.2 m while the ratio demands 1.25 × 5.2 = 6.5 m. The larger value, 6.50 m, meets both requirements without adding margins twice.',
        'F079 HI NPSH Margin, What is NPSH margin, HI 1.D',
    ),
    (
        'A vented suction tank warms at fixed level and flow. Which change reduces available NPSH at constant density?',
        'Higher vapor pressure at the pump inlet',
        ['Lower losses through the suction strainer', 'Higher atmospheric pressure on the liquid', 'Lower pump elevation relative to the surface'],
        'Available suction head equals absolute total suction head less vapor pressure head. Heating raises the subtracted term, while reduced losses or more static head improve availability.',
        'F078 HI 1.D, Eq 1.D.6 and HI 1.A, Eqs 1.A.3-6',
    ),
    (
        'A two-stage ideal-gas compressor raises 100 kPa to 1600 kPa absolute. Assuming constant cp, equal stage efficiencies and perfect lossless intercooling, what intermediate pressure minimizes work?',
        '400 kPa absolute',
        ['850 kPa absolute', '800 kPa absolute', '750 kPa absolute'],
        'Equal pressure ratios minimize the sum of the two stage inputs under these assumptions. The geometric mean √(100 × 1600) gives 400 kPa absolute, a ratio of four per stage.',
        'F089 NASA Compressor, work relation',
    ),
    (
        'Still air at 600 kPa gauge and 127°C feeds an isentropic converging nozzle with a 5.0 cm² exit. It discharges to surroundings at 100 kPa absolute. With k=1.4 and R=287 J/(kg·K), what mass flow results?',
        '0.707 kg/s',
        ['0.445 kg/s', '0.646 kg/s', '1.222 kg/s'],
        'Stagnation conditions are 700 kPa absolute and 400 K. Choking occurs below 0.528 × 700 = 370 kPa, so the exit is sonic at 370 kPa and 400/1.2 = 333 K, not at 100 kPa. There the speed is 366 m/s and the density is 3.864 kg/m³. Multiplying by 0.00050 m² gives 0.707 kg/s.',
        'F092 NASA Isentropic, Eq 6, NASA Choking, sonic condition and F091 NASA Choking',
    ),
    (
        'An adiabatic diffuser slows gas from 250 to 50 m/s. What change in static enthalpy follows with no shaft work?',
        'An increase of 30 kJ/kg',
        ['A decrease of 30 kJ/kg', 'An increase of 20 kJ/kg', 'A decrease of 20 kJ/kg'],
        'The lost kinetic energy becomes static enthalpy. Subtract the squared speeds before dividing by 2000 to obtain (250² − 50²)/2000 = 30 kJ/kg.',
        'F094 Yan 5.5, nozzle and diffuser',
    ),
]

# Calculations use full precision until the answer is rounded.
CHECKS = [
    (round((3*2**2+.8*5**2)/(2*9.81), 2), 1.63),  # EQP-001
    (round(100*(4/5)**5, 1), 32.8),  # EQP-003
    (round(35+20*2.31/.8, 1), 92.8),  # EQP-004
    (15*3/(2+3), 9),  # EQP-005
    (15*2/(2+3), 6),  # EQP-005
    (round(900*140*1.15/(3960*.78), 1), 46.9),  # EQP-006
    (round(sqrt((54-18)/.03), 1), 34.6),  # EQP-007
    (round(100*14*.95/18, 1), 73.9),  # EQP-009
    (round(1.005*290*(4**(.4/1.4)-1)/.82, 1), 172.7),  # EQP-010
    (round(600*(2/2.4)**3.5), 317),  # EQP-011
    (round(sqrt(100**2+2*45000), 0), 316),  # EQP-012
    (round(2.4*3/12/.020, 1), 30.0),  # EQP-013
    (round(120*sqrt(.81/9), 1), 36.0),  # EQP-014
    ((64/1400)/(64/700), 0.5),  # EQP-015
    ((64/1400)/(64/700)*2**2, 2),  # EQP-015
    (round(6*(300/200)**2+6, 1), 19.5),  # EQP-016
    (round(100*(1-(1500/1800)**2)), 31),  # EQP-018
    (round(100*(1-(1500/1800)**3)), 42),  # EQP-018
    (round(sqrt(40/(.04/4+.015)), 1), 40.0),  # EQP-019
    (round(80*.86*.9, 1), 61.9),  # EQP-021
    (round(110*2.5+40, 0), 315),  # EQP-022
    (round(580/(1+.2*1.5**2), 0), 400),  # EQP-023
    (round((6-2)**2/2, 1), 8.0),  # EQP-025
    (round(1/(-2*log10(.004/3.7))**2, 4), 0.0284),  # EQP-027
    (round(60/9.81-2+(2**2-6**2)/19.62, 2), 2.49),  # EQP-028
    (round(285/24/2**.65, 1), 7.6),  # EQP-029
    (round(sqrt((32+28-15)/.05), 1), 30.0),  # EQP-031
    (round(1800*sqrt(1600)/100**.75, 0), 2277),  # EQP-032
    (round(100*(1.06**3-1)), 19),  # EQP-033
    (round(100*(1.1*1.2/sqrt(1.21)-1), 1), 20.0),  # EQP-035
    (round(180*pi*8**2/4, 0), 9048),  # EQP-037
    (round(100*(1-(95/125)**1.852), 1), 39.8),  # EQP-039
    ((120/60)**2, 4),  # EQP-041
    (round((24*1500+10*2500)/.9/1000, 1), 67.8),  # EQP-042
    (round(.8**2*(50-.03*(20/.8)**2), 1), 20.0),  # EQP-043
    (round(max(5.2+1,1.25*5.2), 2), 6.50),  # EQP-044
    (round(sqrt(100*1600), 0), 400),  # EQP-046
    ((250**2-50**2)/2000, 30),  # EQP-048
    (round(sqrt(((95-12.3)*1000/(988*9.81)-2.0-2.0-.6)/(.0010+.0015)), 1), 39.7),  # EQP-008
    (round((1200-15*4**2-25*4**2)*4/.70/1000, 2), 3.20),  # EQP-017
    (round(1800*sqrt((26+.010*20**2+.020*20**2)/50), 0), 1569),  # EQP-030
    (round(2.0*1.005/.82*(295*((300/98)**(.4/1.4)-1)+345*((950/280)**(.4/1.4)-1)), 0), 626),  # EQP-034
    (round(sqrt(30/(.012+1/(1/sqrt(.0625)+1/sqrt(.160))**2))*(1/sqrt(.0625))/(1/sqrt(.0625)+1/sqrt(.160)), 1), 17.8),  # EQP-040
    (round(5e-4*700e3*sqrt(1.4/(287*400.15))*(2/2.4)**3, 3), 0.707),  # EQP-047
]
