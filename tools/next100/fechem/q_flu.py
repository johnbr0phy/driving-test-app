Q = [
    # Form 1
    (
        "Water weighs 9.81 kN/m³. What pressure difference separates depths of 2 and 5 m in still water?",
        "29.4 kPa", ["49.1 kPa", "19.6 kPa", "68.7 kPa"],
        "The taps differ in depth by 5 − 2 = 3 m. Multiply this difference by the water's specific weight to get 29.43 kPa. Using five meters would give pressure relative to the surface.",
        "F049 University Physics Volume 1 14.1 pressure with depth",
    ),
    (
        "A full pipe narrows from 60 to 40 mm diameter. How does mean speed change for steady incompressible flow?",
        "It rises by 125%", ["It rises by 50%", "It falls by 56%", "It falls by 33%"],
        "The same volume passes both sections each second. The speed ratio is the inverse area ratio, (60/40)² = 2.25, an increase of 125%. A 50% increase uses diameters instead of areas.",
        "F053 University Physics Volume 1 14.5 continuity",
    ),
    (
        "A liquid (ρ = 900 kg/m³, μ = 0.03 Pa·s) averages 0.8 m/s in a 50 mm pipe. What is Re?",
        "1,200", ["600", "2,400", "1,500"],
        "Use diameter in meters and the mean speed. The Reynolds number is 900 × 0.8 × 0.050/0.03 = 1200. Using the radius would halve it.",
        "F057 LearnChemE Pipe flow equations, Lienhard 6e Reynolds number, section 7.2 entry length",
    ),
    ("Two large open reservoirs differ in elevation by 18 ft. With 7 ft of pipe loss, what pump head sustains upward flow?",
     "25 ft of head",
     ["11 ft of head", "18 ft of head", "7 ft of head"],
     "With equal atmospheric pressures and negligible surface speeds, the pump supplies elevation rise and losses. The head required is 18 + 7 = 25 ft. Subtracting the loss would understate the lift.",
     "F061 LearnChemE Pipe flow equations mechanical energy equation"),
    # Form 2
    (
        "Liquid weighs 60 lbf/ft³. A 5 ft³ float is 70% submerged. What buoyant force acts on it?",
        "210 lbf upward", ["300 lbf upward", "90 lbf upward", "429 lbf upward"],
        "Only 0.70 × 5 = 3.5 ft³ of liquid is displaced. Its weight of 3.5 × 60 = 210 lbf sets the upward buoyant force. Using the float's entire volume assumes full submersion.",
        "F050 University Physics Volume 1 14.4 Archimedes' principle",
    ),
    (
        "A steady gas stream doubles in density and triples in mean speed. What happens to the required pipe area?",
        "It falls to one sixth", ["It falls to two thirds", "It grows to six times", "It grows to three halves"],
        "For uniform flow, mass rate is density times speed times area. At fixed mass rate the sixfold increase in density times speed requires one sixth the area.",
        "F054 University Physics Volume 1 14.5, Yan 5.2 mass flow",
    ),
    ("A horizontal capillary doubles in radius and triples in length. At fixed viscosity and pressure drop, how does fully developed laminar volumetric flow of a Newtonian fluid change?",
     "It increases by a factor of 16/3",
     ["It increases by a factor of 4/3", "It decreases to 2/3 of the original", "It decreases to 8/9 of the original"],
     "Poiseuille flow scales with the fourth power of radius and inversely with length. The new flow is 2⁴/3 = 16/3 times the old flow. An area ratio alone misses the change in the velocity profile.",
     "F058 University Physics Volume 1 14.7 Poiseuille's law"),
    (
        "A pump adds 25 m of head at 0.08 m³/s. The liquid weighs 8 kN/m³. What hydraulic power reaches it?",
        "16 kW", ["200 kW", "2.0 kW", "0.64 kW"],
        "The liquid weight rate is 8 × 0.08 = 0.64 kN/s. Multiplying by 25 m of added head gives 16 kW. The product of specific weight and head alone is a pressure.",
        "F062 LearnChemE Pipe flow equations power",
    ),
    # Form 3
    (
        "A linear velocity profile spans 1 to 3 m/s across 2 mm of Newtonian oil. At 0.30 Pa·s, what shear stress results?",
        "300 Pa", ["600 Pa", "450 Pa", "150 Pa"],
        "The velocity difference is 3 − 1 = 2 m/s across 0.002 m. Viscosity times that gradient gives 0.30 × 2/0.002 = 300 Pa. Adding the speeds would describe opposite travel.",
        "F051 University Physics Volume 1 14.7 parallel plate viscosity",
    ),
    (
        "Water of density 1,000 kg/m³ accelerates from 2 to 6 m/s through a horizontal ideal Venturi. What pressure change occurs?",
        "Drop of 16 kPa", ["Rise of 16 kPa", "Drop of 8 kPa", "Rise of 8 kPa"],
        "The pressure drop is half the density times the increase in squared speed. This gives 1000 × (6² − 2²)/2 = 16,000 Pa, or 16 kPa. Squaring the speed difference would give 8 kPa.",
        "F055 University Physics Volume 1 14.6, Woolf 3.5 Bernoulli and Venturi meter",
    ),
    (
        "A Newtonian liquid has fully developed laminar flow in a circular pipe. How does centerline speed compare with mean speed?",
        "Twice the mean speed", ["Half the mean speed", "Equal to the mean speed", "Three halves of the mean speed"],
        "The parabolic profile reaches its maximum on the axis. Averaging over the circular area gives half that maximum, making the centerline speed twice the mean.",
        "F059 Lienhard 6e eq. 7.14 and mean velocity",
    ),
    (
        "An insulated steady turbine passes 4 kg/s as enthalpy drops from 900 to 650 kJ/kg. Ignoring speed and elevation changes, what power results?",
        "1.0 MW", ["2.6 MW", "3.6 MW", "6.2 MW"],
        "The turbine extracts 900 − 650 = 250 kJ/kg from the stream. Multiplying by 4 kg/s gives 1000 kJ/s, or 1 MW. The entire inlet enthalpy flow is much larger.",
        "F063 Yan 5.3 5.3.1 turbines",
    ),
    # Form 4
    (
        "A vacuum gauge reads 4.0 psi below local atmospheric pressure of 14.2 psia. What is absolute pressure?",
        "10.2 psia", ["18.2 psia", "10.7 psia", "18.7 psia"],
        "The signed gauge pressure is −4.0 psi. Add it to the local atmospheric reading to obtain 14.2 − 4.0 = 10.2 psia. Using a different atmospheric reference shifts the result.",
        "F052 University Physics Volume 1 14.2 absolute and gauge pressure",
    ),
    (
        "Flow through a conventional vertical rotameter increases. How does the meter accommodate it?",
        "Greater flow area at similar pressure drop", ["Greater pressure drop at fixed flow area", "Smaller flow area at similar pressure drop", "Smaller pressure drop at fixed flow area"],
        "The float rises to a wider part of the tapered tube, increasing the passage area. The pressure drop remains approximately constant, unlike a meter with a fixed restriction.",
        "F056 Woolf 3.5 rotameter",
    ),
    (
        "A pipe has L/D = 400, Darcy friction factor 0.025 and velocity head 0.60 m. What is its friction loss?",
        "6.0 m of head", ["1.5 m of head", "24.0 m of head", "10.0 m of head"],
        "Multiply the Darcy friction factor by L/D and the velocity head. The result is 0.025 × 400 × 0.60 = 6 m. The intermediate product 10 is dimensionless and still needs the velocity head.",
        "F060 LearnChemE Pipe flow equations straight pipe loss",
    ),
    (
        "An adiabatic compressor needs 90 kJ/kg ideally. At 75% isentropic efficiency, how much work does it actually consume?",
        "120.0 kJ/kg", ["67.5 kJ/kg", "112.5 kJ/kg", "360.0 kJ/kg"],
        "Compressor efficiency is ideal work divided by actual work for the same inlet and discharge pressure. Dividing 90 by 0.75 gives 120 kJ/kg. Multiplication would suggest using less than the ideal minimum.",
        "F064 LearnChemE Turbines and compressors equations compressor efficiency",
    ),
]

CHECKS = [
    (round(9.81*(5-2),1), 29.4),  # F049
    (.7*5*60, 210),  # F050
    (.3*(3-1)/.002, 300),  # F051
    (14.2-4, 10.2),  # F052
    (100*((60/40)**2-1), 125),  # F053
    (1/(2*3), 1/6),  # F054
    (1000*(36-4)/2000, 16),  # F055
    (900*.8*.05/.03, 1200),  # F057
    (2**4/3, 16/3),  # F058
    (.025*400*.6, 6),  # F060
    (18+7, 25),  # F061
    (8*.08*25, 16),  # F062
    (4*(900-650)/1000, 1),  # F063
    (90/.75, 120),  # F064
]
