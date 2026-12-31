Q = [
    # Form 1
    ("Three steady feeds contain four nonreacting species. How many independent mixer material balances are available?",
     "4",
     ["3", "5", "7"],
     "Each species gives one independent equation. Summing those four already accounts for total mass.",
     "F001 L4 Key points, component independence"),
    ("A separator takes 500 kg/h at 28% oil by mass. Outlets contain 70% and 10% oil. What's the richer flow?",
     "150 kg per hour",
     ["180 kg per hour", "200 kg per hour", "350 kg per hour"],
     "If all 500 kg/h left at 10%, it would carry 50 kg/h of oil. The extra 90 requires 90/(0.70 - 0.10) = 150 kg/h.",
     "F005 L6 Separator balances and d49 introduction to distillation"),
    ("Hydrogenation A + 2H₂ → C receives 50 kmol/h fresh A and 100 kmol/h fresh H₂. Reactor feed needs 4 mol H₂ per mole of A, and 80% of A converts per pass. All unreacted A and H₂ return without loss. What is the total reactor inlet flow?",
     "313 kmol per hour",
     ["188 kmol per hour", "250 kmol per hour", "463 kmol per hour"],
     "With complete recycle, all 50 kmol/h of fresh A reacts. The reactor inlet therefore carries 50/0.80 = 62.5 kmol/h of A and 4 × 62.5 = 250 kmol/h of H₂. The total is 312.5 kmol/h. Leaving out recycled A gives only 250 kmol/h.",
     "F009 L9 Recycle ratio and F012 L9 Single-pass and overall conversion"),
    ("Of 80 kg/h fresh reactant, 4 kg/h leaves in purge and 6 kg/h in product. What's overall conversion?",
     "87.5% conversion",
     ["92.5% conversion", "95.0% conversion", "83.3% conversion"],
     "Unreacted material leaves at 10 kg/h across both outlets. The plant consumes 70 of the 80 kg/h supplied.",
     "F013 L9 Overall conversion for a process with recycle"),
    ("For 2A + 3B → C, what maximum yield follows from 18 mol A and 24 mol B?",
     "8 mol",
     ["9 mol", "12 mol", "6 mol"],
     "A could produce 18/2 = 9 mol of C, but B supplies only 24/3 = 8 mol. B limits production.",
     "F017 d17 Chapter 36, Step 1 on limiting reactant"),
    ("2A → B releases 150 kJ per reaction as written. What heat accompanies consumption of 12 mol A?",
     "900 kJ",
     ["1,800 kJ", "450 kJ", "3,600 kJ"],
     "The reaction occurs 12/2 = 6 times on the stated molar basis. Six releases of 150 kJ total 900 kJ.",
     "F021 d17 Chapter 36, stoichiometric enthalpy change"),
    ("Liquid Cp rises linearly from 2 to 3 kJ/(kg·K) over 60 K. What's the constant-pressure enthalpy gain?",
     "150 kJ per kg",
     ["120 kJ per kg", "180 kJ per kg", "90 kJ per kg"],
     "The average of the endpoint heat capacities is 2.5 kJ/(kg·K). Multiplying by 60 K gives 150 kJ/kg.",
     "F025 d16 Chapter 35, heat capacity at constant pressure"),
    ("An evaporator concentrates 5,000 kg/h of solution from 10% to 25% solids. Feed at 60°C with Cp 4.0 kJ/(kg·K) boils at 100°C. A circulation pump adds 180 kW. Latent heats are 2,250 kJ/kg for the vapor and 2,100 for heating steam. Without heat losses, how much steam condenses?",
     "3,287 kg per hour",
     ["2,906 kg per hour", "3,595 kg per hour", "3,904 kg per hour"],
     "Water evaporated is 5,000 × (1 - 0.10/0.25) = 3,000 kg/h. Heating the feed takes 800,000 kJ/h and evaporation takes 6,750,000 kJ/h. The pump supplies 180 × 3,600 = 648,000 kJ/h, so steam provides 6,902,000 kJ/h. Dividing by 2,100 gives 3,287 kg/h. Ignoring the pump gives 3,595 kg/h.",
     "F029 d38 Section 5.2, control-volume energy equation and F002 L3 Important equations, steady material balance and F032 d16 Chapter 35, latent heat term"),
    # Form 2
    ("An evaporator concentrates 900 lb/h from 12% to 30% nonvolatile solids. What's the water removal rate?",
     "540 lb per hour",
     ["360 lb per hour", "630 lb per hour", "792 lb per hour"],
     "All 108 lb/h of solids leave in 108/0.30 = 360 lb/h of concentrate. The remaining 540 lb/h leaves as vapor.",
     "F002 L3 Important equations, steady material balance"),
    ("A 90% efficient grit filter treats 80% of uniform feed. What percentage escapes after bypass mixing?",
     "28% escapes",
     ["18% escapes", "30% escapes", "12.5% escapes"],
     "The bypass carries 20% of the original grit. The filter passes another 10% of the remaining 80%, or eight percentage points.",
     "F006 L6 Splitting point and mixer balances"),
    ("An ammonia loop receives 100 kmol/h of fresh gas containing 1 mol% argon, with nitrogen and hydrogen in a 1:3 ratio. Conversion is 20% per pass. All ammonia condenses. Argon leaves only in a purge gas containing 10 mol% argon. How much ammonia is produced?",
     "45.0 kmol per hour",
     ["49.5 kmol per hour", "90.0 kmol per hour", "9.9 kmol per hour"],
     "Argon enters at 1 kmol/h, so the purge is 1/0.10 = 10 kmol/h and carries away 9 kmol/h of reactants. The other 99 - 9 = 90 kmol/h reacts. Four moles of N₂ + 3H₂ make two of ammonia, giving 45.0 kmol/h. The conversion per pass sets the recycle size, not the overall output.",
     "F010 L6 Component balance for splitting point and F011 L7 Key points on impurity accumulation"),
    ("Each pass converts 50% of A. Recycling 80% of residual A gives what steady inlet for 60 mol/s fresh A?",
     "100 mol per second",
     ["120 mol per second", "150 mol per second", "75 mol per second"],
     "The return supplies 0.80 × 0.50 = 40% of reactor feed. The fresh 60 mol/s supplies the other 60%.",
     "F014 L6 Mixer, reactor and splitting point"),
    ("A 60 mol charge undergoes 3A → 2B. How many total moles remain at 12 mol extent?",
     "48 mol",
     ["24 mol", "36 mol", "54 mol"],
     "Each mole of extent removes three moles and creates two. The net loss is 12 mol.",
     "F018 d7 Chapter 11, change in moles with extent"),
    ("A → B and C → B release 75 and 25 kJ/mol respectively. What's ΔH for A → C?",
     "-50 kJ per mol",
     ["-100 kJ per mol", "+50 kJ per mol", "+100 kJ per mol"],
     "Reverse the second step to consume B. The enthalpies add to -75 + 25 = -50 kJ/mol.",
     "F022 d17 Chapter 36, Hess's law"),
    ("Heating, vaporization and superheating require 90, 800 and 60 kJ/kg respectively. What duty supplies 2 kg/s?",
     "1,900 kW",
     ["1,780 kW", "1,720 kW", "1,660 kW"],
     "Include both sensible changes and the latent heat. The total is 2 × (90 + 800 + 60) kW.",
     "F026 d16 Chapter 35, phase-change calculation steps"),
    ("Heat input is 240 kW, shaft output 35 kW and stream gain 180 kW. What's heat loss?",
     "25 kW",
     ["60 kW", "95 kW", "145 kW"],
     "With other energy terms negligible, input less work out and stream gain gives 240 - 35 - 180 = 25 kW.",
     "F030 d38 Section 5.2, rate of energy transfer"),
    # Form 3
    ("A dryer takes 1,000 kg/h of wet solids from 40% to 10% water, wet basis. Air humidity rises from 0.010 to 0.040 kg water per kg dry air. Inlet air occupies 0.87 m³ per kg dry air. What inlet fan capacity is needed?",
     "9,667 m³ per hour",
     ["8,700 m³ per hour", "7,250 m³ per hour", "5,220 m³ per hour"],
     "Dry solids stay at 600 kg/h, so the product holds 600 × 0.10/0.90 = 66.7 kg/h of water. The air removes 400 - 66.7 = 333.3 kg/h. Each kilogram of dry air picks up 0.030 kg, so 11,111 kg/h is needed, or 9,667 m³/h. Taking 30% of the wet feed as evaporation gives only 8,700 m³/h.",
     "F003 L3 Important equations, component balance and F002 L3 Important equations, steady material balance"),
    ("Inflow is 12 m³/h for five hours. Outflow is 9 m³/h for four. What's net accumulation?",
     "24 cubic meters",
     ["15 cubic meters", "12 cubic meters", "33 cubic meters"],
     "The tank takes in 60 m³ and discharges 9 × 4 = 36 m³. The difference stays in the tank.",
     "F007 L5 Overall balance and initial condition"),
    ("Inert enters at 2.4 kmol/h. Only the purge removes it, at 8 mol% inert. What's steady purge flow?",
     "30 kmol per hour",
     ["15 kmol per hour", "24 kmol per hour", "9.6 kmol per hour"],
     "Inert enters at 2.4 kmol/h. Purging 2.4/0.08 = 30 kmol/h removes it at the same rate.",
     "F011 L7 Key points on impurity accumulation and L6 inert and splitter balances"),
    ("A separator recycles 25% of incoming product and exports 45 kg/h. How much product enters the separator at steady state?",
     "60 kg per hour",
     ["56.25 kg per hour", "33.75 kg per hour", "180 kg per hour"],
     "The unrecycled 75% leaves at 45 kg/h. Divide by 0.75 to find the full incoming product rate of 60 kg/h.",
     "F015 L6 Material balances on separator and L5 component balance with generation"),
    ("A → B and 2A → C consume 22 mol A while making 7 mol C. How much B forms?",
     "8 mol",
     ["15 mol", "11 mol", "4 mol"],
     "Producing 7 mol of C consumes 14 mol of A. The remaining 8 mol consumed each yield one mole of B.",
     "F019 L8 Main points, multiple reactions and d7 Chapter 11, extent"),
    ("Formation enthalpies are -30 kJ/mol for A and -85 for B. What's ΔH° for 2A → B?",
     "-25 kJ per mol",
     ["-55 kJ per mol", "-145 kJ per mol", "+25 kJ per mol"],
     "Subtract the reactant contribution twice. The result per mole of B is -85 - 2(-30) = -25 kJ.",
     "F023 d17 Chapter 36, reference states and formation enthalpies"),
    ("An insulated mixer combines 3 kg/s at 80 kJ/kg and 2 kg/s at 180 kJ/kg. What's outlet enthalpy?",
     "120 kJ per kg",
     ["130 kJ per kg", "140 kJ per kg", "100 kJ per kg"],
     "With only stream enthalpy transfers, divide 3 × 80 + 2 × 180 kW by the combined 5 kg/s.",
     "F027 d38 Section 5.2, control-volume energy equation"),
    ("Feed of 10 mol SO₂, 10 mol O₂ and 80 mol N₂ enters an adiabatic converter at 400°C. SO₂ + ½O₂ → SO₃ releases 98 kJ/mol SO₂ at 400°C, and 60% of the SO₂ reacts. Mean Cp in J/(mol·K) is 50 for SO₂, 32 for O₂, 31 for N₂ and 70 for SO₃. What is the outlet temperature?",
     "577°C",
     ["489°C", "693°C", "1,097°C"],
     "Six moles of SO₂ react and release 6 × 98 = 588 kJ. The outlet holds 4 mol SO₂, 7 mol O₂, 80 mol N₂ and 6 mol SO₃, with total heat capacity 3,324 J/K. The rise is 588,000/3,324 = 177 K, so the outlet is 577°C. Assuming complete conversion gives 693°C.",
     "F031 d17 Chapter 36, energy balance by reaction enthalpy"),
    # Form 4
    ("Blending 12% and 42% syrup gives 22% by mass. What dilute-to-rich mass ratio works?",
     "2 to 1",
     ["1 to 2", "3 to 1", "7 to 2"],
     "One pound of dilute syrup falls 10 points short. Each rich pound supplies 20 excess points, enough for two dilute pounds.",
     "F004 L6 Mixer component balance"),
    ("A tank holds 20 L at 4 g/L. Volume rises 2 L/min and concentration 0.3 g/L/min. What's solute accumulation?",
     "14 g per minute",
     ["6 g per minute", "8 g per minute", "12 g per minute"],
     "Differentiate volume times concentration. The two contributions are 20 × 0.3 and 4 × 2 g/min.",
     "F008 L5 Component balance with generation and consumption"),
    ("Reactor feed contains 70 mol/s fresh A and 30 recycled. Discharge contains 40 mol/s A. What's single-pass conversion?",
     "60% conversion",
     ["43% conversion", "70% conversion", "86% conversion"],
     "Of the 100 mol/s entering the reactor, 40 survive. The 60 mol/s consumed represent 60% of reactor feed.",
     "F012 L9 Single-pass and overall conversion"),
    ("Exhaust contains 3 mol/s CO₂ and 4 mol/s CO. What O₂ rate accounts for these oxygen atoms?",
     "5 mol per second",
     ["7 mol per second", "3.5 mol per second", "10 mol per second"],
     "The stream carries 3 × 2 + 4 = 10 mol/s of oxygen atoms. Each oxygen molecule contributes two atoms.",
     "F016 L8 Key points, reactive balances"),
    ("2A → B + CO₂ releases 150 kJ per mole of A. A reactor vents CO₂ as it forms, at 3.0 m³/min measured at 300 K and 100 kPa. The jacket can remove 500 kW. What cooling margin or shortfall exists?",
     "101 kW shortfall",
     ["199 kW margin", "350 kW margin", "169 kW shortfall"],
     "The vent carries 100 × 3.0/(8.314 × 300) = 0.1203 kmol/min of CO₂. Two moles of A react per mole of CO₂, so A disappears at 0.2406 kmol/min. That releases 0.2406 × 150,000/60 = 601 kW, which exceeds jacket capacity by 101 kW. A 1:1 mole ratio would wrongly show a 199 kW margin.",
     "F020 d7 Chapter 11, rate of formation and F021 d17 Chapter 36, stoichiometric enthalpy change and d13 Chapter 27, ideal gas law"),
    ("Reference ΔH for A → B is -80 kJ/mol. Feed gains 15 and product 25 kJ/mol above reference. What's operating ΔH?",
     "-70 kJ per mol",
     ["-90 kJ per mol", "-40 kJ per mol", "-120 kJ per mol"],
     "Cool A to reference, react, then heat B. Adding -15, -80 and 25 gives -70 kJ/mol.",
     "F024 d17 Chapter 36, three-step path"),
    ("A nozzle accelerates flow from 40 to 160 m/s. What's the specific kinetic energy gain?",
     "12 kJ per kg",
     ["7.2 kJ per kg", "12.8 kJ per kg", "24 kJ per kg"],
     "Subtract the squared speeds and divide by two. The result is 12,000 J/kg, or 12 kJ/kg.",
     "F028 d38 Section 5.2, energy terms"),
    ("Dry steam condenses at 2,100 kJ/kg with 10% heat loss. What flow delivers 945 kW without subcooling?",
     "0.50 kg per second",
     ["0.45 kg per second", "0.55 kg per second", "0.40 kg per second"],
     "Each kilogram delivers 0.90 × 2,100 = 1,890 kJ. The required rate is 945/1,890 = 0.50 kg/s.",
     "F032 d16 Chapter 35, latent heat term and d38 section 5.2.3"),
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (50/.8*5, 312.5),  # BAL-003
    (round((5000*4*40+3000*2250-180*3600)/2100,-1), 3290),  # BAL-008
    ((99-(1/.1-1))*2/4, 45.0),  # BAL-011
    (round((400-600/9)/.03*.87,-1), 9670),  # BAL-017
    (round(400+6*98000/(4*50+7*32+80*31+6*70)), 577),  # BAL-024
    (round(2*100*3/(8.314*300)*150000/60-500), 101),  # BAL-029
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (50/.8*5, 312.5),  # BAL-003
    (round((5000*4*40+3000*2250-180*3600)/2100,-1), 3290),  # BAL-008
    ((99-(1/.1-1))*2/4, 45.0),  # BAL-011
    (round((400-600/9)/.03*.87,-1), 9670),  # BAL-017
    (round(400+6*98000/(4*50+7*32+80*31+6*70)), 577),  # BAL-024
    (round(2*100*3/(8.314*300)*150000/60-500), 101),  # BAL-029
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (50/.8*5, 312.5),  # BAL-003
    (round((5000*4*40+3000*2250-180*3600)/2100), 3287),  # BAL-008
    ((99-(1/.1-1))*2/4, 45.0),  # BAL-011
    (round((400-600/9)/.03*.87), 9667),  # BAL-017
    (round(400+6*98000/(4*50+7*32+80*31+6*70)), 577),  # BAL-024
    (round(2*100*3/(8.314*300)*150000/60-500), 101),  # BAL-029
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (50/.8*5, 312.5),  # BAL-003
    (round((5000*4*40+3000*2250-180*3600)/2100), 3287),  # BAL-008
    ((99-(1/.1-1))*2/4, 45.0),  # BAL-011
    (round((400-600/9)/.03*.87), 9667),  # BAL-017
    (round(400+6*98000/(4*50+7*32+80*31+6*70)), 577),  # BAL-024
    (round(2*100*3/(8.314*300)*150000/60-500), 101),  # BAL-029
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (50/.8*5, 312.5),  # BAL-003
    (round((5000*4*40+3000*2250-180*3600)/2100), 3287),  # BAL-008
    ((99-(1/.1-1))*2/4, 45.0),  # BAL-011
    (round((400-600/9)/.03*.87), 9667),  # BAL-017
    (round(400+6*98000/(4*50+7*32+80*31+6*70)), 577),  # BAL-024
    (round(2*100*3/(8.314*300)*150000/60-500), 101),  # BAL-029
]
