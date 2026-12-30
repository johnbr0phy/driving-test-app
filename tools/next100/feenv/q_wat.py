"""Original FE Environmental practice problems. Source tags refer to facts.py."""

from math import pi, sqrt

Q = [
    # Form 1
    ("A 100 mL sample needs 12.0 mL of 0.020 N acid at endpoint. What total alkalinity follows?",
     "120 mg/L as CaCO₃",
     ["100 mg/L as CaCO₃", "107 mg/L as CaCO₃", "134 mg/L as CaCO₃"],
     "Alkalinity as calcium carbonate is acid volume × normality × 50,000 divided by original sample volume. This gives 12 × 0.020 × 50,000/100 = 120 mg/L. Including the acid in the denominator would give about 107 mg/L.",
     "F176 [wpiw] Alkalinity"),
    ("Influent solids are 80 mg/L at 5,000 m³/day. Effluent is 20 mg/L at 4,500 m³/day. What mass percentage is removed?",
     "77.5%",
     ["75.0%", "72.2%", "82.0%"],
     "Incoming mass is 5,000 × 80/1,000 = 400 kg/day. The discharge carries 4,500 × 20/1,000 = 90 kg/day. The retained share is (400 - 90)/400 = 77.5%. Comparing concentrations alone gives 75% and misses the flow change.",
     "F180 [wpiw] Removal"),
    (
        'A circular settling basin must handle 7,500 m³/day at a maximum surface overflow rate of 30 m/day. What is the theoretical minimum diameter to the nearest centimeter?',
        '17.84 m',
        ['8.92 m', '15.81 m', '31.62 m'],
        'Required plan area is flow divided by surface overflow rate, 7,500/30 = 250 m². Solve πD²/4 = 250 for D = 17.84 m rounded. The value 8.92 m is the radius.',
        'F183 [wpiw] Surface loading or surface overflow rate',
    ),
    (
        'A reverse osmosis plant runs steadily. Why does one outlet become much saltier than the feed?',
        'Water passes through while ions accumulate in concentrate',
        ['Salts pass through the membrane faster than water', 'The membrane exchanges hardness for dissolved sodium', 'A regenerant stream dissolves ions from the surface'],
        'Pressure drives water through a semipermeable membrane while much of the dissolved salt stays in the concentrate. A saline regenerant is characteristic of resin treatment and is unnecessary to explain this continuous salt balance.',
        'F187 [epadrink] Reverse osmosis/nanofiltration',
    ),
    (
        'Adding ferric salt before a settling basin lowers dissolved phosphate. Where should much of the removed phosphorus appear?',
        'Floc collected at the basin bottom',
        ['Dissolved salts in the clarified effluent', 'Gas released at the water surface', 'Free water recycled from the basin'],
        'Iron salts can convert soluble phosphorus into solids and incorporate it into floc. Settling then carries the phosphorus into the residual solids. The decline in dissolved phosphate reflects a change of phase.',
        'F194 [epawaste] Page 18, coagulation-sedimentation',
    ),
    (
        'A coastal utility can recharge its aquifer with treated reclaimed water. Which problem could that project directly limit?',
        'Seawater moving into freshwater wells',
        ['Calcium scale forming inside service lines', 'Chloride rejection at a desalination plant', 'Evaporative losses from surface reservoirs'],
        'Recharge can support freshwater head near the coast and oppose inland movement of saline water. It does not remove hardness inside a distribution system or improve salt rejection by a membrane.',
        'F203 [epaused] Enhance groundwater supplies',
    ),
    # Form 2
    (
        'At 2.4 million US gallons/day carrying 18 mg/L nitrate as nitrogen, what daily nitrogen load enters?',
        '360 lb/day as N',
        ['150 lb/day as N', '43.2 lb/day as N', '864 lb/day as N'],
        'Multiply flow in million gallons per day by concentration and the conversion factor. The load is 2.4 × 18 × 8.34 = 360 lb/day as nitrogen rounded. The product 43.2 alone still needs conversion.',
        'F178 [wpiw] Loading Rate, lb/day',
    ),
    (
        'Rags collect on bar screens but sand wears downstream pumps. Which unit should the engineer assess first?',
        'Grit removal chamber',
        ['Fine debris screen', 'Primary scum skimmer', 'Flow equalization basin'],
        'Bar screens intercept large debris. Dense abrasive particles such as sand are the target of grit removal. A skimmer addresses floating material and would leave the abrasive load in the passing flow.',
        'F186 [epawaste] Pages 9-11, preliminary operations',
    ),
    (
        'At 8,000 m³/day, how much coagulant product (40% active by mass) delivers 12 mg/L active?',
        '240 kg/day',
        ['38.4 kg/day', '96.0 kg/day', '384 kg/day'],
        'The active requirement is 12 × 8,000/1,000 = 96 kg/day. Each kilogram of product provides 0.40 kg active, so the product rate is 96/0.40 = 240 kg/day. Multiplying by 0.40 would reduce an already active-only mass.',
        'F191 [wpiw] Feed Rate, kg/day',
    ),
    (
        'A sodium-form exchanger lowers calcium and magnesium in groundwater. Which other change follows directly from the exchange?',
        'Sodium rises as hardness falls',
        ['Sodium falls as hardness falls', 'Chloride rises as calcium falls', 'Chloride falls as magnesium falls'],
        'The resin retains positively charged hardness ions and releases sodium ions to maintain charge balance. A chloride exchange would involve negatively charged ions instead. Salt in the regeneration supply does not imply chloride release by the exchange itself.',
        'F192 [epadrink] Cation exchange',
    ),
    (
        'How do a rotating contactor and conventional activated sludge differ in growth type, in that order?',
        'Attached then suspended',
        ['Suspended then attached', 'Both use attached growth', 'Both use suspended growth'],
        'A rotating contactor carries attached growth on disks. Conventional activated sludge uses suspended growth. The moving disks can look like a suspended system, but the growth stays attached to a surface.',
        'F198 [epawaste] Pages 11-12, secondary treatment',
    ),
    ("A mineral slurry centrifuge has 4% solids in feed, 20% in cake and 1% in centrate by mass. What fraction of feed solids enters the cake?",
     "78.9%",
     ["75.0%", "80.8%", "82.4%"],
     "For 100 kg of feed there are 4 kg of solids. If x kg goes to cake, 0.20x + 0.01(100 - x) = 4, giving 15.79 kg of cake. Its 3.158 kg of solids represents 78.9% of the incoming 4 kg. A concentration comparison alone gives 75%.",
     "F201 [wpiww] Solids capture, centrifuges"),
    # Form 3
    (
        'Wells contain 10 and 50 mg/L chloride. What share from the stronger well gives 22 mg/L?',
        '30% of blend flow',
        ['24% of blend flow', '44% of blend flow', '70% of blend flow'],
        'Let f be the fraction from the 50 mg/L well. Conservation gives 10(1 - f) + 50f = 22. Thus f = (22 - 10)/(50 - 10) = 0.30. The remaining 70% comes from the lower concentration source.',
        'F177 [wpiw] Blending or three normal equation',
    ),
    (
        'For a 2.4 L flow-proportional composite of 12 equal-time portions, what volume corresponds to 1.6 times average flow?',
        '320 mL',
        ['125 mL', '200 mL', '384 mL'],
        'The mean portion size is 2,400/12 = 200 mL. Scale it by current flow over average flow to get 200 × 1.6 = 320 mL. The 125 mL result uses the reciprocal flow ratio.',
        'F181 [wpiw] Composite sample single portion',
    ),
    (
        'Four 120 ft² filters share 1,080 gpm. What loading results when one stops and total flow stays constant?',
        '3.00 gpm/ft²',
        ['2.25 gpm/ft²', '4.50 gpm/ft²', '9.00 gpm/ft²'],
        'The available filter area falls to 3 × 120 = 360 ft². Dividing 1,080 gpm by that area gives 3.00 gpm/ft². Using the original four filters gives the earlier loading of 2.25 gpm/ft².',
        'F185 [wpiw] Filter loading rate',
    ),
    (
        'A packed tower removes volatile solvent from water. Why does increasing wetted packing area help?',
        'It exposes more liquid to the passing gas',
        ['It increases resin capacity for dissolved anions', 'It shortens the diffusion path inside carbon pores', 'It increases settling area for suspended solids'],
        'Volatile molecules can transfer from water into the passing air. Wetted packing provides more interface for that transfer. Resin capacity matters for ion exchange, while the packing here serves as a contact surface.',
        'F189 [epadrink] Packed tower aeration',
    ),
    (
        'Corrosive finished water has low pH. Which direct change explains why a caustic soda feed may help?',
        'It raises pH by neutralizing acidity',
        ['It reduces pH by removing carbonate', 'It removes chloride by anion exchange', 'It raises hardness by releasing calcium'],
        'Caustic soda supplies alkalinity and raises pH. Adjusting low pH can reduce corrosion downstream. Sodium hydroxide supplies no calcium, so its direct role here is acidity control.',
        'F196 [epadrink] Caustic feed',
    ),
    (
        'A 150 ft² press runs eight hours daily and recovers 90% of 6,000 lb/day dry mineral solids. What is its operating yield?',
        '4.5 lb/(h ft²)',
        ['1.5 lb/(h ft²)', '5.0 lb/(h ft²)', '5.6 lb/(h ft²)'],
        'The press recovers 6,000 × 0.90 = 5,400 lb/day. Divide by eight operating hours and 150 ft² for 4.5 lb/(h ft²). Using the entire 24-hour day would give 1.5 lb/(h ft²).',
        'F202 [wpiww] Filter yield, lb/hr/ft²',
    ),
    # Form 4
    (
        'Nutrient inflow increases and lake oxygen drops after a heavy bloom. Which chain best explains the observations?',
        'Excess plant growth followed by decay',
        ['Increased sediment settling followed by clearer water', 'Salinity dilution followed by lower oxygen solubility', 'Phosphorus precipitation followed by less plant growth'],
        'Excess nutrients can support a bloom. As that material dies and decomposes, oxygen demand rises. Phosphorus removal would limit a nutrient supporting the bloom and would not explain that sequence.',
        'F182 [epawaste] Water quality, nutrients',
    ),
    (
        'A clarifier discharges 1.8 million US gallons/day over both sides of two 45 ft launders. What is the loading per active weir foot?',
        '10,000 gpd/ft',
        ['20,000 gpd/ft', '40,000 gpd/ft', '5,000 gpd/ft'],
        'Each launder has 90 ft of active crest because flow reaches both sides. The total length is 180 ft, giving 1,800,000/180 = 10,000 gallons per day per foot. Omitting one side doubles the result.',
        'F184 [wpiw] Weir overflow rate',
    ),
    (
        'A chloride-form resin removes nitrate from well water. After successful regeneration, which stream receives much of that nitrate?',
        'Spent regenerant brine',
        ['Finished drinking water', 'Fresh regenerant supply', 'Incoming raw well water'],
        'The resin captures nitrate during service. Regeneration releases those accumulated ions into the waste brine. The fresh regenerant enters before it collects the removed material.',
        'F193 [epadrink] Anion exchange',
    ),
    (
        'Peroxide improves UV removal of a trace organic. What distinguishes this advanced oxidation process from direct photolysis?',
        'Hydroxyl radicals attack the organic',
        ['The organic absorbs photons directly', 'Oxygen bubbles strip out the organic', 'Particles absorb the incident UV light'],
        'UV and hydrogen peroxide can generate highly reactive hydroxyl radicals. Those radicals oxidize organic contaminants. Direct photolysis instead requires the compound itself to absorb light.',
        'F195 [epadrink] Ultraviolet photolysis and advanced oxidation',
    ),
    (
        'Suspended solids leaving a trickling filter cloud the final discharge. Which unit normally intercepts that material?',
        'Secondary settling tank',
        ['Primary settling tank', 'Headworks screen', 'Influent grit chamber'],
        'The downstream clarifier separates solids carried out of the secondary stage. A primary tank removes settleable solids upstream, before that stage. Screens and grit removal belong earlier in the treatment train.',
        'F199 [epawaste] Pages 11-12, sedimentation',
    ),
    ("Mineral residuals rise from 3% to 18% solids with no solids loss. What fraction of the original wet mass remains to haul?",
     "One sixth",
     ["One third", "Three twentieths", "Four fifths"],
     "Dry mass stays fixed, so initial wet mass times 0.03 equals final wet mass times 0.18. The wet mass ratio is 0.03/0.18 = 1/6. The 15 percentage point rise in solids concentration is different from the decrease in hauled mass.",
     "F200 [epawaste] Pages 19-20, residuals"),
]

CHECKS = [
    (12*.02*50000/100, 120),  # F176
    (100*(1-(4500*20)/(5000*80)), 77.5),  # F180
    (round(sqrt(4*7500/(30*pi)),2), 17.84),  # F183
    (round(2.4*18*8.34), 360),  # F178
    (12*8000/(1000*.4), 240),  # F191
    (round(100*.20*(.04-.01)/(.04*(.20-.01)),1), 78.9),  # F201
    (100*(22-10)/(50-10), 30),  # F177
    (2400/12*1.6, 320),  # F181
    (1080/(3*120), 3),  # F185
    (6000*.90/(8*150), 4.5),  # F202
    (1800000/(2*2*45), 10000),  # F184
    (.03/.18, 1/6),  # F200
]
