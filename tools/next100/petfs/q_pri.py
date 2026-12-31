"""Original PE Mechanical TFS practice. Thermal/Fluid Principles."""

from math import pi, sqrt, log, tanh

Q = [
    # Form 1
    (
        'A furnace wall drops from 860°C to 110°C across consecutive resistances of 0.12 and 0.38 m²·K/W. What is the interface temperature?',
        '680 °C',
        ['290 °C', '623 °C', '485 °C'],
        'The layers carry the same heat flux, 750/(0.12 + 0.38) = 1500 W/m². Subtract the first layer drop of 1500 × 0.12 K from 860°C to get 680 °C.',
        'F002 MIT 16.4, Eqs 16.21-22',
    ),
    (
        'For a fixed-temperature 2 mm radius wire, k=0.045 W/(m·K) and h=9 W/(m²·K). What insulation thickness maximizes steady heat loss?',
        '3.0 mm',
        ['5.0 mm', '8.0 mm', '6.0 mm'],
        'Increasing area initially lowers the outside film resistance. Peak loss occurs at outer radius k/h = 5 mm, leaving 3.0 mm of insulation over the wire.',
        'F007 MIT 17.2, Eqs 17.24-28',
    ),
    ("A lumped-capacitance model of a casting cools from 180°C to 100°C in eight minutes by constant-coefficient convection to 20°C air. When from the start will it reach 40°C?",
     "24 min",
     ["16 min", "14 min", "20 min"],
     "Excess temperature above ambient falls from 160 K to 80 K in eight minutes. Reaching a 20 K excess takes three such half-lives, or 24 min.",
     "F011 MIT 18.3, Eqs 18.16-18"),
    (
        'Parallel gray plates at 800 K and 400 K have ε=0.6 each. What net radiant flux crosses their narrow gap?',
        '9.3 kW/m²',
        ['13.1 kW/m²', '7.8 kW/m²', '21.8 kW/m²'],
        'Divide the blackbody difference σ(800⁴ − 400⁴) by 1/0.6 + 1/0.6 − 1. This accounts for reflections between both surfaces and gives 9.3 kW/m².',
        'F013 MIT 19.3, infinite planes',
    ),
    (
        'Ideal air fills 8 m³ at 500 kPa gauge and 27°C. Given 100 kPa ambient and R=0.287 kJ/(kg·K), what mass is stored?',
        '55.7 kg',
        ['46.4 kg', '37.1 kg', '61.2 kg'],
        'Use 600 kPa absolute and 300.15 K. The stored mass PV/(RT) is 55.7 kg. Gauge pressure alone would give the inventory above ambient at the same temperature.',
        'F017 Yan 2.6, absolute and gauge pressures, 3.4, ideal gas',
    ),
    (
        'Wet steam enters at 2490 kJ/kg. With hf=690 and hg=2790 kJ/kg, what percentage by mass is liquid?',
        '14.3%',
        ['85.7%', '10.8%', '12.0%'],
        'Quality is the vapor fraction, (2490 − 690)/(2790 − 690). Subtract it from one to find the liquid fraction of 14.3%.',
        'F020 Yan 2.6, saturated mixtures',
    ),
    ("A spring-loaded piston expands slowly from 0.10 to 0.35 m³ along a linear 200-to-480 kPa absolute path. What work leaves the gas?",
     "85.0 kJ",
     ["120.0 kJ", "50.0 kJ", "76.5 kJ"],
     "The area below the pressure-volume line is a trapezoid. Average pressure is 340 kPa, so multiplying by the 0.25 m³ volume increase gives 85.0 kJ.",
     "F022 Yan 4.6, boundary work, MIT 2.1"),
    (
        'A 360 kW engine receives 900 kW at 750 K and rejects heat at 300 K. What total entropy generation rate results?',
        '0.60 kW/K',
        ['1.20 kW/K', '1.80 kW/K', '0.24 kW/K'],
        'The reversible power limit is 900(1 − 300/750) = 540 kW. Divide the 180 kW lost work rate by the 300 K ambient temperature to obtain 0.60 kW/K.',
        'F029 MIT 6.1 and 6.5, lost work',
    ),
    (
        'A dryer processes 5 kg/s dry air at 100 kPa. Vapor pressure rises from 2 to 6 kPa. What evaporation rate results?',
        '0.135 kg/s',
        ['0.124 kg/s', '0.199 kg/s', '0.027 kg/s'],
        'At each state the humidity ratio is 0.622 times vapor pressure divided by dry air pressure. Multiply the increase, 0.622(6/94 − 2/98), by the dry air flow to obtain 0.135 kg/s.',
        'F034 NWS Mixing Ratio, actual mixing ratio',
    ),
    ("An open tank holds 7 ft of water (62.4 lbf/ft³) beneath 3 ft of oil (50 lbf/ft³). What is the bottom gauge pressure?",
     "4.08 psi",
     ["4.33 psi", "3.47 psi", "3.03 psi"],
     "The layers contribute 436.8 and 150 lbf/ft². Divide their sum by 144 in²/ft² for 4.075 psi, or 4.08 psi to two decimal places.",
     "F036 OpenStax 14.1, pressure with depth"),
    ("A steady diffuser triples area and raises density from 0.8 to 1.2 kg/m³. At 90 m/s inlet speed, which outlet conditions follow?",
     "20 m/s with reduced volume flow",
     ["30 m/s with unchanged volume flow", "45 m/s with reduced volume flow", "60 m/s with unchanged volume flow"],
     "Mass flow ρAV stays constant. The higher density reduces volume flow to two-thirds of its inlet value, and tripling area gives 90(0.8/1.2)/3 = 20 m/s.",
     "F040 Yan 5.5, mass flow rate and steady flow"),
    ("A vane reverses a horizontal 12 kg/s water jet from 25 to 20 m/s. What force acts on the vane?",
     "540 N",
     ["60 N", "300 N", "480 N"],
     "Take incoming velocity as positive, so outgoing velocity is −20 m/s. The vane exerts 12(−20 − 25) = −540 N on the water. The water therefore pushes the vane downstream with 540 N.",
     "F043 MIT 10.1, momentum theorem"),
    ("Oil at 2 m/s has ν=6 mm²/s. For 75 mm bore and 0.15 mm roughness, which Moody coordinates apply?",
     "Re = 25,000 and ε/D = 0.002",
     ["Re = 25,000 and ε/D = 0.004", "Re = 12,500 and ε/D = 0.004", "Re = 12,500 and ε/D = 0.002"],
     "Use 2000 mm/s so the Reynolds number is 2000 × 75/6 = 25,000. Divide roughness by the full bore to get 0.15/75 = 0.002.",
     "F047 HI 3.A, Eq 3.A.4 and Moody diagram"),
    (
        'An adiabatic test duct develops a stationary normal shock. Which pressure changes should downstream instruments show?',
        'Higher static and lower stagnation pressure',
        ['Lower static and higher stagnation pressure', 'Higher static and unchanged stagnation pressure', 'Lower static and unchanged stagnation pressure'],
        'The shock slows and compresses the stream, raising static pressure. Irreversibility reduces stagnation pressure even though the stagnation temperature stays constant.',
        'F050 NASA Normal Shock, properties',
    ),
    # Form 2
    (
        'A 6 ft² hatch conducts 720 Btu/h through two inches of lining at ΔT=120°F. What is the conductivity?',
        '0.167 Btu/(h·ft·°F)',
        ['1.000 Btu/(h·ft·°F)', '2.000 Btu/(h·ft·°F)', '6.000 Btu/(h·ft·°F)'],
        'Solve steady slab conduction for k = QL/(AΔT). Convert two inches to 1/6 ft before multiplying the heat flux by thickness and dividing by the temperature difference to get 0.167 Btu/(h·ft·°F).',
        'F001 MIT 16.3.1, Eqs 16.19-20',
    ),
    (
        'A jacket spans radii 25 to 75 mm with ΔT=135 K and k=0.06 W/(m·K). What heat leaks per meter?',
        '46.3 W/m',
        ['73.4 W/m', '36.7 W/m', '50.9 W/m'],
        'Radial conduction area grows with radius. Use 2πkΔT/ln(ro/ri) per unit length, giving 2π × 0.06 × 135/ln(3) = 46.3 W/m.',
        'F004 MIT 16.5.1, cylindrical shell',
    ),
    (
        'A quenched billet develops a severe center-to-surface temperature gradient. Which change best supports a lumped thermal model?',
        'Reduce film conductance while retaining geometry',
        ['Increase coolant velocity to raise convection', 'Use an alloy with lower thermal conductivity', 'Increase diameter at unchanged surface conditions'],
        'For a nearly uniform internal temperature, the Biot number hL/k should be small. Lowering the external coefficient gives conduction more time to equalize the interior.',
        'F008 MIT 17.3 and 18.3, Eq 18.14',
    ),
    (
        'A 0.4 m² port has view factor 0.6 to a 3 m² panel. What is the reverse view factor?',
        '8.0%',
        ['13.3%', '60.0%', '5.3%'],
        'Reciprocity equates the two area-weighted view factors. From the panel, the port occupies 0.4 × 0.60/3 of the view, or 8.0%.',
        'F015 MIT 19.4, Eq 19.4',
    ),
    ("The steam state in a stationary receiver is known. How should the modeler convert enthalpy at that state to specific internal energy?",
     "Subtract the product of pressure and specific volume",
     ["Add the product of pressure and specific volume", "Subtract the product of temperature and entropy", "Add the product of temperature and entropy"],
     "A stream entering the receiver carries flow work, incorporated in h = u + Pv. Inventory in the stationary receiver stores internal energy, so subtract Pv from the enthalpy at the same state.",
     "F018 Yan 2.6, stored energy and enthalpy"),
    (
        'During slow compression with PV¹·³ constant, PV rises from 60 to 96 kJ. What work enters the gas?',
        '120 kJ',
        ['28 kJ', '36 kJ', '78 kJ'],
        'Work by the gas is (96 − 60)/(1 − 1.3) = −120 kJ. The requested compression input is the positive magnitude, 120 kJ.',
        'F023 Yan 4.6, polytropic work',
    ),
    (
        'A rigid insulated tank fills from vacuum through a valve. Why can the final air temperature exceed the supply temperature?',
        'Incoming flow work increases stored internal energy',
        ['The inlet valve delivers external shaft work', 'Gas expansion displaces the receiver wall', 'The final inventory stores flow work separately'],
        'Incoming mass carries enthalpy, including the work required to push it across the inlet. With no heat loss or shaft work, this energy remains as internal energy once motion subsides.',
        'F026 MIT 2.3.3, transient filling',
    ),
    (
        'A copper block cools from 500 K to 300 K. With c=0.39 kJ/(kg·K), how much specific entropy does it lose?',
        '0.199 kJ/(kg·K)',
        ['0.260 kJ/(kg·K)', '0.156 kJ/(kg·K)', '0.087 kJ/(kg·K)'],
        'The entropy change is 0.39 ln(300/500), which is negative on cooling. The magnitude lost is 0.199 kJ/(kg·K).',
        'F030 Yan 6.12, entropy of a solid or liquid',
    ),
    ("On a straight reversible T-s path, temperature rises from 350 to 550 K and Δs=0.4 kJ/(kg·K). What heat enters per kilogram?",
     "180 kJ/kg",
     ["220 kJ/kg", "140 kJ/kg", "165 kJ/kg"],
     "Integrate absolute temperature against specific entropy. For a straight segment, mean temperature is 450 K and the area is 450 × 0.4 = 180 kJ/kg.",
     "F033 Yan 6.12, entropy definition"),
    (
        'An open water tank has a 3 ft wide vertical gate from 2 to 6 ft deep. Using 62.4 lbf/ft³, what net force acts against atmospheric pressure?',
        '2995 lbf',
        ['4493 lbf', '1498 lbf', '2246 lbf'],
        'Atmospheric loads cancel. Multiply the 12 ft² gate area by the gauge pressure at its 4 ft centroid, giving 2995 lbf.',
        'F037 OpenStax 14.1, definition of pressure and variation with depth',
    ),
    (
        'A vessel receives 8 kg/s. Discharge ramps linearly from 2 to 10 kg/s in 90 seconds. How does inventory change?',
        'Peaks before the end and finishes 180 kg higher',
        ['Rises throughout and finishes 540 kg higher', 'Peaks before the end and finishes 90 kg lower', 'Falls throughout and finishes 180 kg lower'],
        'Inventory peaks when discharge reaches 8 kg/s. Average discharge is 6 kg/s over the full ramp, leaving a net increase of (8 − 6) × 90 = 180 kg.',
        'F041 Yan 5.5, transient flow',
    ),
    (
        'In a level lossless water line, velocity rises from 3 to 9 m/s. What static pressure drop results?',
        '36.0 kPa',
        ['18.0 kPa', '40.5 kPa', '72.0 kPa'],
        'The gain in kinetic energy per volume is ρ(9² − 3²)/2. For water at 1000 kg/m³, this takes 36.0 kPa from the static pressure.',
        "F044 OpenStax 14.6, Bernoulli's equation",
    ),
    (
        'A capillary bore shrinks by 15% after coating. At fixed pressure drop and viscosity, what fraction of laminar flow remains?',
        '52.2%',
        ['72.2%', '85.0%', '47.8%'],
        'For fully developed Newtonian flow through a round tube, flow varies with the fourth power of bore. The remaining fraction is 0.85⁴, or 52.2%.',
        "F046 OpenStax 14.7, Poiseuille's law",
    ),
    (
        'Tunnel air at 250 K flows at 410 m/s. Given k=1.4 and R=287 J/(kg·K), what Mach number results?',
        '1.29',
        ['1.53', '1.18', '0.77'],
        'The local sound speed is √(1.4 × 287 × 250) = 317 m/s. Divide stream speed by this value to obtain Mach 1.29.',
        'F048 NASA Isentropic, Eqs 1-2',
    ),
    # Form 3
    (
        'Steel bridges occupy 4% of a wall with isothermal faces. Steel and core conductances are 45 and 1.2 W/(m²·K), respectively. What percentage of heat bypasses the core?',
        '61.0%',
        ['4.0%', '97.4%', '39.0%'],
        'The two paths share the same temperature difference. Their area-weighted conductances are 1.80 and 1.152 W/(m²·K), so the steel carries 61.0% of total heat flow.',
        'F003 MIT 16.4, Eq 16.23',
    ),
    (
        'Spherical insulation spans radii 0.4 to 0.6 m with k=0.05 W/(m·K) and ΔT=80 K. What steady heat loss results?',
        '60.3 W',
        ['40.2 W', '90.5 W', '62.8 W'],
        'Integrating across spherical surfaces gives 4πkΔT/(1/ri − 1/ro). Both radii matter, giving 60.3 W instead of a result based on a single surface area.',
        'F005 MIT 16.5.2, spherical shell',
    ),
    (
        'A 40 mm plate generates 600 kW/m³ uniformly between 90°C faces. With k=10 W/(m·K), what steady peak temperature results?',
        '102 °C',
        ['138 °C', '93 °C', '114 °C'],
        'Symmetry puts the hottest point at the midplane. With half-thickness 0.020 m, the rise is 600000 × 0.020²/(2 × 10) = 12 K, giving 102 °C.',
        'F009 MIT 18.1, Eqs 18.1-5',
    ),
    ("A black thermocouple with insulated leads sits in hot gas inside cooler black walls. How should its steady reading be corrected to recover gas temperature?",
     "Add the net radiation loss per area divided by h",
     ["Subtract the net radiation loss per area divided by h", "Add the total probe emission per area divided by h", "Subtract the wall irradiation per area divided by h"],
     "The colder walls receive more radiation than they return. With negligible lead conduction, the gas must supply that net loss by convection, so it is hotter than the probe.",
     "F014 MIT 19.3, Example 2 energy balance"),
    (
        'Wet steam has quality 0.05. Given vf=0.001 and vg=0.2 m³/kg, what fraction of the vessel volume contains vapor?',
        '91.3%',
        ['5.0%', '95.0%', '8.7%'],
        'Per kilogram of mixture, vapor occupies 0.010 m³ and liquid 0.00095 m³. Divide vapor volume by total volume to get 91.3%. Quality measures mass fraction.',
        'F019 Yan 2.6, two-phase mixtures, MIT 8.1',
    ),
    ("At saturation, hfg=2100 kJ/kg, T=420 K and vg−vf=0.4 m³/kg. Using the local saturation slope, what pressure rise is estimated for 2 K warming?",
     "25.0 kPa",
     ["12.5 kPa", "4.0 kPa", "10.0 kPa"],
     "The local slope of the saturation curve is hfg/[T(vg − vf)] = 12.5 kPa/K. Over this short interval the estimated rise is 25.0 kPa.",
     "F021 MIT 8.4, Clausius-Clapeyron equation"),
    (
        'An ideal gas expands slowly and isothermally from 2 to 6 ft³ starting at 90 psia. What work is delivered?',
        '28476 ft·lbf',
        ['51840 ft·lbf', '12367 ft·lbf', '17280 ft·lbf'],
        'Convert the initial pressure to lbf/ft² by multiplying by 144. The work is P₁V₁ ln(V₂/V₁) = 90 × 144 × 2 × ln(3) = 28476 ft·lbf.',
        'F024 Yan 4.6, ideal gas work',
    ),
    (
        'An engine between 327°C and 27°C reservoirs takes in 500 kW. What is its reversible output limit?',
        '250 kW',
        ['459 kW', '41 kW', '500 kW'],
        'For fixed source and sink temperatures, maximum efficiency is 1 − 300.15/600.15. Applying it to the heat input gives 250 kW. Celsius ratios overstate performance.',
        'F028 Yan 6.12, heat engine, MIT 6.1',
    ),
    ("Steam flows at 3 kg/s through a valve. Specific entropy rises 0.12 kJ/(kg·K) while 30 kW escapes through a 375 K boundary. What entropy generation rate results?",
     "0.44 kW/K",
     ["0.28 kW/K", "0.36 kW/K", "0.60 kW/K"],
     "The outgoing stream carries 0.36 kW/K more entropy than the inlet. Heat loss also carries 30/375 = 0.08 kW/K outward, so the valve must generate 0.44 kW/K.",
     "F032 Yan 6.12, steady entropy balance"),
    (
        'Mercury levels differ 120 mm across level water taps. With mercury SG=13.6, what pressure difference does the manometer indicate?',
        '14.83 kPa',
        ['16.01 kPa', '17.19 kPa', '1.18 kPa'],
        'At equal tap elevations, the water column offsets part of the mercury head. Use (13.6 − 1) × 9.81 × 0.120 to get 14.83 kPa.',
        'F038 OpenStax 14.2, gauges and manometers',
    ),
    (
        'An empty 450 lbf vessel displaces 12 ft³ of water weighing 62.4 lbf/ft³. What minimum anchoring force prevents uplift?',
        '299 lbf',
        ['749 lbf', '1199 lbf', '450 lbf'],
        "Water provides 748.8 lbf of buoyancy. The tank's weight resists lift, so the anchors must supply the remaining 299 lbf before any design allowance.",
        "F039 OpenStax 14.4, Archimedes' principle",
    ),
    (
        'Water streams of 2 and 3 kg/s enter a mixer at 200 and 450 kJ/kg, respectively. With 50 kW heat loss, what is the exit enthalpy?',
        '340 kJ/kg',
        ['360 kJ/kg', '350 kJ/kg', '315 kJ/kg'],
        'Subtract the heat loss from the incoming 1750 kW enthalpy flow. Dividing 1700 kW by the combined 5 kg/s gives 340 kJ/kg.',
        'F042 Yan 5.5, mixing chamber',
    ),
    (
        'A Pitot probe measures 1.8 kPa impact pressure in oil of density 900 kg/m³. What is the local speed?',
        '2.00 m/s',
        ['1.41 m/s', '1.90 m/s', '1.00 m/s'],
        'The pressure difference is ρV²/2. With pressure expressed in pascals, √(2 × 1800/900) gives 2.00 m/s.',
        'F045 OpenStax 14.6, measuring velocity',
    ),
    ("A gas with constant heat capacity ratio 1.4 crosses a normal shock at Mach 2. Upstream static pressure is 80 kPa absolute. What is the downstream static pressure?",
     "360 kPa",
     ["320 kPa", "387 kPa", "448 kPa"],
     "The normal shock pressure ratio is [2 × 1.4 × 2² − (1.4 − 1)]/(1.4 + 1) = 4.5. Multiply the upstream static pressure by this ratio to obtain 360 kPa.",
     "F051 NASA Normal Shock, pressure and Mach relations"),
    # Form 4
    (
        'Hot oil at 170°C heats a wall at 12 kW/m². For h=300 W/(m²·K), what is the oil-side surface temperature?',
        '130 °C',
        ['210 °C', '40 °C', '150 °C'],
        'Convection requires a 12000/300 = 40 K film drop. Heat flows from oil into the wall, placing the surface at 130 °C.',
        'F006 MIT 17.2, Eqs 17.20-23',
    ),
    (
        "A uniform insulated-tip fin has mL=1.5. What percentage of the corresponding infinite fin's heat transfer does it deliver?",
        '90.5%',
        ['60.3%', '77.7%', '22.3%'],
        'The common heat transfer factor cancels in the ratio, leaving tanh(1.5) = 90.5%. Dividing by mL again would calculate fin efficiency against an isothermal fin.',
        'F010 MIT 18.2, insulated tip solution',
    ),
    ("A furnace tile's absolute temperature increases 20% while emissivity falls 25%. How does its emitted radiant power change?",
     "55.5% increase",
     ["8.0% increase", "107.4% increase", "29.6% increase"],
     "For unchanged area, emission scales with εT⁴. The final-to-initial ratio is 0.75 × 1.2⁴ = 1.5552, which means an increase of 55.5%.",
     "F012 MIT 19.1-2, Eq 19.1 and NIST CODATA sigma"),
    (
        'An opaque gray shield reflects 30% of incident radiation. Under 6 kW/m² irradiation, what flux does it absorb?',
        '4.2 kW/m²',
        ['1.8 kW/m²', '6.0 kW/m²', '2.9 kW/m²'],
        'With no transmission, the absorbed fraction is 1 − 0.30. Multiplying by the incident flux gives 4.2 kW/m² before subtracting any radiation the shield emits.',
        'F016 MIT 19.2-3, opaque surfaces',
    ),
    (
        'A drum holds 60 lbm of 20%-quality steam. With hf=300 and hfg=900 Btu/lbm, what total enthalpy does it contain?',
        '28800 Btu',
        ['10800 Btu', '61200 Btu', '14400 Btu'],
        'All 60 lbm carry the saturated liquid reference enthalpy. Only 12 lbm receive the vaporization increment, so total enthalpy is 60 × 300 + 12 × 900 = 28800 Btu.',
        'F020 Yan 2.6, saturated mixtures',
    ),
    ("A rigid sealed tank receives 45 kJ heat and 15 kJ stirring work. For mcv=3 kJ/K, what temperature rise results?",
     "20 K",
     ["10 K", "15 K", "25 K"],
     "Stirring adds energy and the rigid boundary does no displacement work. Divide the 60 kJ increase in internal energy by 3 kJ/K to get 20 K.",
     "F025 MIT 2.1, first law and Yan 4.6"),
    (
        'An ideal gas has k=1.3 and R=0.26 kJ/(kg·K). What is its constant-pressure specific heat?',
        '1.127 kJ/(kg·K)',
        ['0.867 kJ/(kg·K)', '0.338 kJ/(kg·K)', '0.200 kJ/(kg·K)'],
        'Combine cp − cv = R with cp/cv = k. Solving gives cp = kR/(k − 1) = 1.127 kJ/(kg·K). Omitting k in the numerator gives cv.',
        'F027 Yan 5.5, heat capacities',
    ),
    (
        'Ideal gas warms from 300 to 420 K as absolute pressure doubles. With cp=1.01 and R=0.29 kJ/(kg·K), what specific entropy change results?',
        '0.139 kJ/(kg·K)',
        ['0.541 kJ/(kg·K)', '0.340 kJ/(kg·K)', '0.041 kJ/(kg·K)'],
        'Heating raises entropy but compression at a fixed temperature lowers it. Evaluate 1.01 ln(420/300) − 0.29 ln(2) to obtain 0.139 kJ/(kg·K).',
        'F031 Yan 6.12, entropy of ideal gas',
    ),
    ("A sealed system receives 120 kJ through a 400 K wall. With 0.08 kJ/K generated internally, what entropy change results?",
     "0.38 kJ/K",
     ["0.22 kJ/K", "0.30 kJ/K", "0.46 kJ/K"],
     "Incoming heat carries 120/400 = 0.30 kJ/K. Add internally generated entropy to this transfer for a total rise of 0.38 kJ/K.",
     "F035 Yan 6.12, closed-system entropy balance"),
    ("A nozzle accelerates 4 kg/s of water horizontally from 5 to 35 m/s. Inlet gauge pressure is 600 kPa over 800 mm². With atmospheric discharge, what force does water exert on the nozzle?",
     "360 N",
     ["600 N", "480 N", "120 N"],
     "Inlet pressure pushes downstream with 480 N, but the water needs just 4(35 − 5) = 120 N net to accelerate. The wall exerts 360 N upstream on the water, so the reaction is 360 N downstream.",
     "F043 MIT 10.1, momentum theorem"),
    (
        'A vented reservoir feeds a free jet 25 ft below the surface. Neglecting losses, what exit speed is possible?',
        '40.1 ft/s',
        ['28.4 ft/s', '22.1 ft/s', '20.1 ft/s'],
        'Both surfaces are at atmospheric pressure and the reservoir surface moves negligibly. Convert the full elevation head into velocity head, giving √(2 × 32.2 × 25) = 40.1 ft/s.',
        "F044 OpenStax 14.6, Bernoulli's equation",
    ),
    (
        "Doubling a capillary's length must leave laminar flow unchanged at fixed viscosity and pressure drop. What bore increase compensates?",
        '18.9%',
        ['41.4%', '70.7%', '100.0%'],
        'For a circular tube, flow scales with diameter to the fourth power divided by length. Diameter must grow by a factor of 2 to the one-quarter power, an increase of 18.9%.',
        "F046 OpenStax 14.7, Poiseuille's law",
    ),
    (
        'At Mach 0.8, air has static pressure 70 kPa absolute. For k=1.4, what impact pressure would an ideal probe measure?',
        '36.7 kPa',
        ['31.4 kPa', '106.7 kPa', '9.0 kPa'],
        'Isentropic deceleration gives stagnation pressure 70(1 + 0.2 × 0.8²)^3.5 kPa. Subtract static pressure to obtain 36.7 kPa. The incompressible estimate misses the density change.',
        'F049 NASA Isentropic, Eqs 5-6',
    ),
    (
        'A supersonic gas stream has k=1.3, Mach 1.8 and static pressure 45 kPa absolute. What is its dynamic pressure?',
        '94.8 kPa',
        ['72.9 kPa', '52.6 kPa', '189.5 kPa'],
        'Dynamic pressure is ρV²/2 even at supersonic speeds. Substituting V² = M²kP/ρ gives 1.3 × 45 × 1.8²/2 = 94.8 kPa.',
        'F052 NASA Isentropic, Eq 5',
    ),
]

# Calculations use full precision until the answer is rounded.
CHECKS = [
    (round(860-750*.12/.5, 0), 680),  # PRI-001
    (round(.045/9*1000-2, 1), 3.0),  # PRI-002
    (round(8*log(160/20)/log(160/80), 0), 24),  # PRI-003
    (round(5.6704e-11*(800**4-400**4)/(2/.6-1), 1), 9.3),  # PRI-004
    (round(600*8/(.287*300.15), 1), 55.7),  # PRI-005
    (round(100*(2790-2490)/(2790-690), 1), 14.3),  # PRI-006
    (round(.25*(200+480)/2, 1), 85.0),  # PRI-007
    (round((900*(1-300/750)-360)/300, 2), 0.60),  # PRI-008
    (round(5*.622*(6/94-2/98), 3), 0.135),  # PRI-009
    ((3*500+7*624)/1440, 4.075),  # PRI-010, rounds to 4.08 psi
    (round(90*.8/1.2/3,4), 20),  # PRI-011
    (round(12*(25+20), 0), 540),  # PRI-012
    (2000*75/6, 25000),  # PRI-013
    (.15/75, .002),  # PRI-013
    (round(720/6*(2/12)/120, 3), 0.167),  # PRI-015
    (round(2*pi*.06*135/log(3), 1), 46.3),  # PRI-016
    (round(100*.4*.6/3, 1), 8.0),  # PRI-018
    (round((96-60)/.3, 0), 120),  # PRI-020
    (round(.39*log(500/300), 3), 0.199),  # PRI-022
    (round((350+550)/2*.4, 0), 180),  # PRI-023
    (round(3*4*4*62.4, 0), 2995),  # PRI-024
    ((8-(2+10)/2)*90, 180),  # PRI-025
    (round((9**2-3**2)/2, 1), 36.0),  # PRI-026
    (round(100*.85**4, 1), 52.2),  # PRI-027
    (round(410/sqrt(1.4*287*250), 2), 1.29),  # PRI-028
    (round(100*.04*45/(.04*45+.96*1.2), 1), 61.0),  # PRI-029
    (round(4*pi*.05*80/(1/.4-1/.6), 1), 60.3),  # PRI-030
    (round(90+600000*.04**2/(8*10), 0), 102),  # PRI-031
    (round(100*.05*.2/(.05*.2+.95*.001), 1), 91.3),  # PRI-033
    (round(2100*2/(420*.4), 1), 25.0),  # PRI-034
    (round(90*144*2*log(3), 0), 28476),  # PRI-035
    (round(500*(1-300.15/600.15), 0), 250),  # PRI-036
    (round(3*.12+30/375, 2), 0.44),  # PRI-037
    (round((13.6-1)*9.81*.12, 2), 14.83),  # PRI-038
    (round(12*62.4-450, 0), 299),  # PRI-039
    (round((2*200+3*450-50)/5, 0), 340),  # PRI-040
    (round(sqrt(2*1800/900), 2), 2.00),  # PRI-041
    (round(80*(2*1.4*2**2-.4)/2.4), 360),  # PRI-042
    (round(170-12000/300, 0), 130),  # PRI-043
    (round(100*tanh(1.5), 1), 90.5),  # PRI-044
    (round(100*(.75*1.2**4-1), 1), 55.5),  # PRI-045
    (round(.7*6, 1), 4.2),  # PRI-046
    (round(60*(300+.2*900), 0), 28800),  # PRI-047
    (round((45+15)/3, 0), 20),  # PRI-048
    (round(1.3*.26/.3, 3), 1.127),  # PRI-049
    (round(1.01*log(420/300)-.29*log(2), 3), 0.139),  # PRI-050
    (round(120/400+.08, 2), 0.38),  # PRI-051
    (round(600000*.0008-4*(35-5), 0), 360),  # PRI-052
    (round(sqrt(2*32.2*25), 1), 40.1),  # PRI-053
    (round(100*(2**.25-1), 1), 18.9),  # PRI-054
    (round(70*((1+.2*.8**2)**3.5-1), 1), 36.7),  # PRI-055
    (round(1.3*45*1.8**2/2, 1), 94.8),  # PRI-056
]
