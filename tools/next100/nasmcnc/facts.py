"""Fact sheet for the NASM Certified Nutrition Coach final exam (nasmcnc).

Chapters from NASM's own table of contents (trainer.nasm.org/nutrition-certification). NASM's
course text is paid, so facts come from the free primary texts named in sources.md: the ISSN
protein position stand (2017), the NIH Office of Dietary Supplements fact sheets, FDA label and
dietary supplement pages, SAMHSA TIP 35 (2019) for motivational interviewing and the stages of
change, open college nutrition textbooks, the JISSN 2026 review of diet questions, and NASM's own
blog for scope of practice. Source tags are the sources.md document and its section.

Not on this sheet, because no primary source could be read inside the search cap: body
composition testing and dietary assessment methods (chapter 18), goal setting (chapter 17),
carbohydrate and fat digestion, fiber types and fatty acid classes (parts of chapters 7 and 8).
"""

# (segment, topic, [(type, fact, source tag), ...])
GROUPS = [
    # ---- PRO: Scope of Practice & Evidence (chapters 1 to 4) ----
    ("PRO", "scope of practice", [
        ("rule", "Medical nutrition therapy for conditions such as diabetes, kidney disease or an eating disorder is outside a nutrition coach's scope and belongs to a licensed professional such as a registered dietitian.", "NASM blog CNC scope of practice"),
        None,  # F002 cut by the fact gate
        ("rule", "Nutrition coaching scope varies by state, so a coach checks the law and title-protection rules of every state where they practice or serve clients.", "NASM blog CNC scope of practice"),
        ("rule", "Under US supplement law, a product represented to treat, prevent or cure a specific disease is a drug, not a dietary supplement.", "FDA Q&A on Dietary Supplements, claims"),
    ]),
    ("PRO", "reading research", [
        ("rule", "Epidemiological (observational) studies show an association between diet and health and cannot determine cause and effect.", "Hawaii Human Nutrition, Types of Scientific Studies"),
        None,  # F006 cut by the fact gate
        None,  # F007 cut by the fact gate
        None,  # F008 cut by the fact gate
        ("definition", "Superfood is a marketing term with no standard scientific definition.", "JISSN 2026 diet questions review, superfoods"),
    ]),

    # ---- ENM: Energy Balance & Metabolism (chapter 5) ----
    ("ENM", "energy expenditure", [
        ("rule", "Total energy expenditure has three parts: basal metabolic rate, the thermic effect of food and physical activity.", "TCC Nutrition ch 7, total energy expenditure"),
        ("rule", "Basal metabolic rate is the largest part of total daily energy expenditure.", "Open Oregon Nutrition 2e, Energy Balance; TCC Nutrition ch 7"),
        ("number", "The thermic effect of food is about 10% of total energy expenditure.", "TCC Nutrition ch 7; Langara Human Nutrition, EER"),
        ("number", "Physical activity accounts for about 15 to 30% of total energy expenditure.", "Open Oregon Nutrition 2e, Energy Balance; TCC Nutrition ch 7"),
        None,  # F014 cut by the fact gate
        ("definition", "Non-exercise activity thermogenesis (NEAT) is the energy used for unstructured daily movement, holding posture and fidgeting.", "Open Oregon Nutrition 2e, Energy Balance"),
        None,  # F016 cut by the fact gate
        None,  # F017 cut by the fact gate
    ]),
    ("ENM", "basal metabolic rate", [
        ("condition", "More lean body mass raises basal metabolic rate, because muscle uses more energy at rest than fat.", "Open Oregon Nutrition 2e table 7.1; Langara Human Nutrition, EER"),
        ("condition", "Fever, illness, stress and a raised thyroid hormone level all raise basal metabolic rate.", "Open Oregon Nutrition 2e table 7.1"),
        ("condition", "Stimulants such as caffeine and tobacco raise basal metabolic rate.", "Open Oregon Nutrition 2e table 7.1"),
        ("condition", "Fasting and calorie restriction lower basal metabolic rate as the body adapts.", "Open Oregon Nutrition 2e table 7.1; Langara Human Nutrition, EER"),
        ("condition", "Pregnancy and lactation raise basal metabolic rate, and older age lowers it.", "Open Oregon Nutrition 2e table 7.1"),
    ]),
    ("ENM", "energy units and needs", [
        ("number", "Carbohydrate and protein each give about 4 kcal per gram, and fat gives about 9 kcal per gram.", "Hawaii Human Nutrition, Energy introduction"),
        None,  # F024 cut by the fact gate
        None,  # F025 cut by the fact gate
        ("rule", "The Estimated Energy Requirement (EER) predicts the energy an adult needs to maintain weight, not to lose or gain it.", "SPSCC Principles of Nutrition 9.1; Langara Human Nutrition, EER"),
        ("condition", "The EER equations do not apply directly to children, pregnant or lactating women, or people with overweight or obesity.", "SPSCC Principles of Nutrition 9.1; TCC Nutrition ch 7"),
        None,  # F028 cut by the fact gate
        ("number", "In the EER equations, the low-active level matches walking about 1.5 to 3 miles a day, and the active (moderate) level about 3 to 10 miles a day.", "SPSCC Principles of Nutrition 9.1 PA values"),
    ]),

    # ---- PRT: Protein (chapter 6) ----
    ("PRT", "daily protein needs", [
        ("number", "ISSN (2017): 1.4 to 2.0 g of protein per kg of body weight a day is enough for most exercising people to build and keep muscle.", "ISSN 2017 protein position stand, point 2"),
        ("number", "ISSN (2017): resistance-trained people eating in a calorie deficit may need 2.3 to 3.1 g of protein per kg a day to keep the most lean mass.", "ISSN 2017 protein position stand, point 3"),
        ("number", "ISSN (2017): protein intakes above 3.0 g per kg a day may help resistance-trained people lose fat mass.", "ISSN 2017 protein position stand, point 4"),
        ("number", "The protein RDA for the general adult population is 0.8 g per kg of body weight a day.", "JISSN 2026 diet questions review, questions 5 and 11"),
        ("number", "The PROT-AGE group recommends 1.0 to 1.5 g of protein per kg a day for older adults, above the 0.8 g per kg RDA.", "JISSN 2026 diet questions review, question 11"),
        ("number", "The Acceptable Macronutrient Distribution Range for protein is 10 to 35% of calories for adults.", "SPSCC Principles of Nutrition 9.1 AMDR; TCC Nutrition table 7.3"),
        ("rule", "A protein target is set in grams per kg of body weight, because a percentage of a low calorie intake can fall below the gram amount needed.", "JISSN 2026 diet questions review, question 6"),
    ]),
    ("PRT", "protein dose and timing", [
        ("number", "ISSN (2017): one serving of protein should give about 0.25 g of high-quality protein per kg of body weight, or 20 to 40 g.", "ISSN 2017 protein position stand, point 5"),
        ("number", "ISSN (2017): each protein dose should supply 700 to 3,000 mg of leucine along with a balanced set of essential amino acids.", "ISSN 2017 protein position stand, point 6"),
        ("number", "ISSN (2017): protein doses are best spread evenly through the day, one every 3 to 4 hours.", "ISSN 2017 protein position stand, point 7"),
        ("number", "ISSN (2017): 30 to 40 g of casein before sleep raises overnight muscle protein synthesis and metabolic rate without affecting fat breakdown.", "ISSN 2017 protein position stand, point 14"),
        ("rule", "ISSN (2017): protein eaten either before or after a workout helps, so the best timing is a matter of individual tolerance.", "ISSN 2017 protein position stand, point 8"),
        ("number", "ISSN (2017): the muscle-building effect of a training session lasts at least 24 hours, but probably fades with time.", "ISSN 2017 protein position stand, point 8"),
        None,  # F043 cut by the fact gate
    ]),
    ("PRT", "protein quality and safety", [
        ("rule", "ISSN (2017): rapidly digested proteins that are high in essential amino acids and have enough leucine stimulate muscle protein synthesis most.", "ISSN 2017 protein position stand, point 10"),
        None,  # F045 cut by the fact gate
        ("rule", "ISSN (2017): endurance athletes should first meet their carbohydrate needs; added protein may then help offset muscle damage and support recovery.", "ISSN 2017 protein position stand, point 13"),
        None,  # F047 cut by the fact gate
        ("rule", "In healthy people without kidney disease, there is no evidence that a high-protein diet harms kidney function.", "JISSN 2026 diet questions review, question 14"),
        ("rule", "A vegan diet can supply enough protein with planning: lower protein quality is offset by eating more protein from varied plant sources.", "JISSN 2026 diet questions review, question 13"),
        ("condition", "On a vegan diet, iron, zinc and vitamin B12 need attention as well as protein.", "JISSN 2026 diet questions review, question 13"),
    ]),

    # ---- CFA: Carbohydrates, Fats & Alcohol (chapters 7 to 9) ----
    ("CFA", "carbohydrate and fat targets", [
        ("number", "The Acceptable Macronutrient Distribution Range for carbohydrate is 45 to 65% of calories.", "SPSCC Principles of Nutrition 9.1 AMDR; TCC Nutrition table 7.3"),
        ("number", "The Acceptable Macronutrient Distribution Range for fat is 20 to 35% of calories for adults.", "SPSCC Principles of Nutrition 9.1 AMDR; TCC Nutrition table 7.3"),
        ("number", "The FDA Daily Value for dietary fiber is 28 g a day, a nutrient to get more of.", "FDA Daily Value page; FDA How to Understand the Nutrition Facts Label"),
        ("number", "The FDA Daily Value for added sugars is 50 g a day on a 2,000-calorie diet, an amount to stay below.", "FDA How to Understand the Nutrition Facts Label, added sugars"),
        ("number", "The FDA Daily Value for saturated fat is 20 g a day on a 2,000-calorie diet, an amount to stay below.", "FDA Daily Value page; FDA Interactive Nutrition Facts Label"),
        ("definition", "On a food label, added sugars include syrups, honey and sugars from concentrated fruit or vegetable juices, as well as sugars added in processing.", "FDA How to Understand the Nutrition Facts Label, added sugars"),
        ("rule", "On a food label, total carbohydrate includes dietary fiber, total sugars and sugar alcohols.", "FDA Interactive Nutrition Facts Label, What's on the label"),
        ("rule", "When calories and protein are matched, carbohydrate is not more fattening than fat.", "JISSN 2026 diet questions review, question 16"),
        ("rule", "The thermic effect of carbohydrate is slightly higher than that of fat.", "JISSN 2026 diet questions review, question 16"),
        ("number", "Sports Medicine 2025 review of expert-group statements: athletes' carbohydrate targets run from 3 to 12 g per kg a day, set by training demand.", "Delany 2025 Sports Med scoping review, abstract"),
    ]),
    ("CFA", "alcohol", [
        ("sequence", "In the liver, alcohol dehydrogenase turns ethanol into acetaldehyde, and acetaldehyde dehydrogenase then turns acetaldehyde into acetate.", "Hawaii Human Nutrition 2e, Alcohol Metabolism"),
        None,  # F062 cut by the fact gate
        None,  # F063 cut by the fact gate
        ("condition", "In a moderate drinker the alcohol dehydrogenase system handles about 80 to 90% of the liver's ethanol; in heavy drinking the microsomal system (MEOS) takes most of the excess.", "Hawaii Human Nutrition 2e, Alcohol Metabolism"),
        ("rule", "Acetate made from alcohol becomes acetyl CoA, which the liver can use to make fatty acids and cholesterol.", "Hawaii Human Nutrition 2e, Alcohol Metabolism"),
        None,  # F066 cut by the fact gate
        ("rule", "The calories on a Nutrition Facts label count energy from carbohydrate, fat, protein and alcohol.", "FDA Interactive Nutrition Facts Label, Calories"),
    ]),

    # ---- MIC: Micronutrients & Hydration (chapters 10 and 11) ----
    ("MIC", "reference intakes", [
        ("definition", "The Recommended Dietary Allowance (RDA) is the daily intake that meets the needs of nearly all (97 to 98%) healthy people.", "NIH ODS Multivitamin/mineral fact sheet, DRI terms"),
        ("condition", "An Adequate Intake (AI) is set when there is not enough evidence to set an RDA.", "NIH ODS Multivitamin/mineral fact sheet, DRI terms"),
        ("definition", "The Tolerable Upper Intake Level (UL) is the highest daily intake unlikely to cause adverse health effects.", "NIH ODS Multivitamin/mineral fact sheet, DRI terms"),
        ("rule", "Adult men and postmenopausal women should avoid a multivitamin that supplies the full Daily Value of iron unless a physician advises it.", "NIH ODS Multivitamin/mineral fact sheet, safety"),
        ("rule", "Smokers should avoid supplements with large amounts of beta-carotene or vitamin A, which have been linked to a higher lung cancer risk.", "NIH ODS Multivitamin/mineral fact sheet, safety"),
        ("condition", "A person taking warfarin should talk to their healthcare provider before using a multivitamin that contains vitamin K.", "NIH ODS Multivitamin/mineral fact sheet, interactions"),
    ]),
    ("MIC", "vitamin D and calcium", [
        ("number", "The vitamin D RDA is 15 mcg (600 IU) a day for adults aged 19 to 70 and 20 mcg (800 IU) for adults over 70.", "NIH ODS Vitamin D fact sheet, recommended intakes"),
        ("number", "The vitamin D upper limit for adults is 100 mcg (4,000 IU) a day.", "NIH ODS Vitamin D fact sheet, upper limits"),
        ("rule", "Vitamin D status is judged by serum 25-hydroxyvitamin D, not by the active 1,25-dihydroxy form.", "NIH ODS Vitamin D fact sheet, serum concentrations"),
        ("condition", "Vitamin D deficiency causes rickets in children and osteomalacia in adults.", "NIH ODS Vitamin D fact sheet, deficiency"),
        ("rule", "Too much sun does not cause vitamin D toxicity; excess intake usually comes from supplements.", "NIH ODS Vitamin D fact sheet, health risks"),
        ("number", "The calcium RDA is 1,000 mg a day for adults aged 19 to 50 and 1,200 mg for women aged 51 to 70.", "NIH ODS Calcium fact sheet, recommended intakes"),
        ("number", "Calcium from a supplement is absorbed best in doses of 500 mg or less.", "NIH ODS Calcium fact sheet, supplements"),
        ("number", "Calcium carbonate is about 40% elemental calcium and calcium citrate about 21%.", "NIH ODS Calcium fact sheet, supplements"),
        ("rule", "Calcium carbonate needs stomach acid, so it is taken with food; calcium citrate can be taken without food.", "NIH ODS Calcium fact sheet, supplements"),
        ("condition", "Oxalic acid in spinach cuts calcium absorption to about 5%, against about 27% from milk.", "NIH ODS Calcium fact sheet, absorption"),
    ]),
    ("MIC", "vitamin B12, iron and folate", [
        ("rule", "Vitamin B12 occurs naturally only in animal foods; plant foods supply it only when fortified.", "NIH ODS Vitamin B12 fact sheet, sources"),
        ("sequence", "Vitamin B12 from food is freed by stomach acid, binds intrinsic factor made in the stomach, and is absorbed in the distal ileum.", "NIH ODS Vitamin B12 fact sheet, absorption"),
        ("condition", "Vegans, older adults, and people taking metformin or acid-lowering drugs are at risk of vitamin B12 deficiency.", "NIH ODS Vitamin B12 fact sheet, groups at risk"),
        ("sign", "Vitamin B12 deficiency causes megaloblastic anemia, and numbness or tingling in the hands and feet that can appear without anemia.", "NIH ODS Vitamin B12 fact sheet, deficiency"),
        ("number", "The body stores 1 to 5 mg of vitamin B12, so deficiency signs can take several years to appear.", "NIH ODS Vitamin B12 fact sheet, deficiency"),
        ("number", "The iron RDA is 8 mg a day for men and 18 mg for women aged 19 to 50.", "NIH ODS Exercise and Athletic Performance fact sheet, iron"),
        ("number", "Vegetarians and vegans need about 1.8 times as much iron as people who eat meat.", "NIH ODS Exercise and Athletic Performance fact sheet, iron"),
        ("rule", "Heme iron from animal foods is absorbed better than nonheme iron; vitamin C raises nonheme iron absorption and calcium can lower it.", "NIH ODS Pregnancy fact sheet, iron"),
        ("number", "Women who could become pregnant should get 400 mcg of folic acid a day from supplements or fortified foods to lower the risk of neural tube defects.", "NIH ODS Multivitamin/mineral fact sheet; NIH ODS Pregnancy fact sheet, folate"),
    ]),
    ("MIC", "hydration and heat", [
        ("condition", "Hyponatremia (low blood sodium) develops when sweat losses are replaced with water but not sodium.", "Hawaii Human Nutrition 2e, Water and Electrolyte Needs"),
        ("sign", "Early signs of hyponatremia are nausea, muscle cramps, disorientation and slurred speech.", "Hawaii Human Nutrition 2e, Water and Electrolyte Needs"),
        None,  # F095 cut by the fact gate
        ("sign", "Heat exhaustion shows as profuse sweating, low blood pressure, disorientation and fainting.", "Hawaii Human Nutrition 2e, Water and Electrolyte Needs"),
        None,  # F097 cut by the fact gate
        ("rule", "Sodium in a sports drink replaces sweat losses and promotes fluid uptake in the small intestine.", "Hawaii Human Nutrition, Water and Electrolytes introduction"),
        None,  # F099 cut by the fact gate
        ("rule", "Thirst is triggered by a dry mouth, low blood volume or a high concentration of electrolytes in the blood.", "Hawaii Human Nutrition, Water and Electrolytes introduction"),
    ]),

    # ---- SUP: Nutrient Timing & Supplements (chapters 12 and 13) ----
    ("SUP", "creatine", [
        ("number", "A creatine monohydrate loading phase is 20 g a day, split into four 5 g portions, for 5 to 7 days.", "NIH ODS Exercise and Athletic Performance fact sheet, creatine"),
        ("number", "After loading, the creatine maintenance dose is 3 to 5 g a day.", "NIH ODS Exercise and Athletic Performance fact sheet, creatine"),
        ("rule", "Creatine helps repeated short bursts of high-intensity effort such as sprints and lifting, and has little value for endurance sports.", "NIH ODS Exercise and Athletic Performance fact sheet, creatine"),
        ("sign", "The usual side effect of creatine is weight gain of 1 to 2 kg in a month, from water retention.", "NIH ODS Exercise and Athletic Performance fact sheet, creatine"),
    ]),
    ("SUP", "caffeine", [
        ("number", "The performance dose of caffeine is 2 to 6 mg per kg of body weight.", "NIH ODS Exercise and Athletic Performance fact sheet, caffeine"),
        ("number", "Caffeine is taken 15 to 60 minutes before exercise, and its half-life is about 4 to 5 hours.", "NIH ODS Exercise and Athletic Performance fact sheet, caffeine"),
        ("rule", "Caffeine works by blocking adenosine receptors, which raises arousal and lowers perceived pain and exertion.", "NIH ODS Exercise and Athletic Performance fact sheet, caffeine"),
        ("number", "The FDA says 400 mg of caffeine a day is not usually dangerous for healthy adults.", "NIH ODS Exercise and Athletic Performance fact sheet, caffeine"),
        ("rule", "Caffeine helps endurance and long intermittent activity more than brief, intense efforts such as a sprint or a lift.", "NIH ODS Exercise and Athletic Performance fact sheet, caffeine"),
        ("condition", "The NCAA restricts caffeine at a urine level of 15 mcg per mL, while WADA does not prohibit or limit it.", "NIH ODS Exercise and Athletic Performance fact sheet, caffeine"),
    ]),
    ("SUP", "buffers and nitrate", [
        ("rule", "Beta-alanine raises muscle carnosine, which buffers the fall in pH during high-intensity exercise.", "NIH ODS Exercise and Athletic Performance fact sheet, beta-alanine"),
        ("number", "ISSN recommends 4 to 6 g of beta-alanine a day, in divided doses of 2 g or less, for at least 2 weeks.", "NIH ODS Exercise and Athletic Performance fact sheet, beta-alanine"),
        ("sign", "Beta-alanine doses of 800 mg or more can cause paresthesia, a harmless tingling of the face, neck and hands that lasts 60 to 90 minutes.", "NIH ODS Exercise and Athletic Performance fact sheet, beta-alanine"),
        ("rule", "Beta-alanine helps most in high-intensity efforts lasting about 60 seconds to 4 minutes.", "NIH ODS Exercise and Athletic Performance fact sheet, beta-alanine"),
        ("number", "The sodium bicarbonate dose is about 300 mg per kg of body weight, taken 1 to 2 hours before exercise.", "NIH ODS Exercise and Athletic Performance fact sheet, sodium bicarbonate"),
        ("sign", "The main side effect of sodium bicarbonate is gastrointestinal distress: nausea, stomach pain, diarrhea and vomiting.", "NIH ODS Exercise and Athletic Performance fact sheet, sodium bicarbonate"),
        ("rule", "Dietary nitrate from beetroot juice is converted to nitric oxide, which widens blood vessels and improves oxygen delivery.", "NIH ODS Exercise and Athletic Performance fact sheet, beetroot"),
        ("number", "Beetroot juice is taken about 2.5 to 3 hours before exercise.", "NIH ODS Exercise and Athletic Performance fact sheet, beetroot"),
    ]),
    ("SUP", "other supplements and regulation", [
        ("definition", "HMB is a metabolite of the amino acid leucine, most often taken at 3 g a day.", "NIH ODS Exercise and Athletic Performance fact sheet, HMB"),
        ("sequence", "Citrulline is converted to arginine and then to nitric oxide.", "NIH ODS Exercise and Athletic Performance fact sheet, citrulline"),
        ("rule", "Iron supplements improve performance only when iron is depleted, so sports nutrition bodies do not recommend them routinely.", "NIH ODS Exercise and Athletic Performance fact sheet, iron"),
        ("rule", "The FDA does not approve dietary supplements or their labels before they are sold; it acts after a product is on the market.", "FDA Q&A on Dietary Supplements, FDA's role"),
        ("role", "The supplement's manufacturer or distributor, not the FDA, is responsible for making sure the product is safe before sale.", "FDA Q&A on Dietary Supplements, FDA's role"),
        None,  # F124 cut by the fact gate
        ("role", "The Federal Trade Commission regulates supplement advertising; the FDA covers safety, quality and labeling.", "FDA Q&A on Dietary Supplements, advertising"),
    ]),

    # ---- BEH: Behavior Change & Coaching (chapters 14 to 17) ----
    ("BEH", "stages of change and motivation", [
        ("definition", "In the precontemplation stage, a person is not considering change and does not intend to change in the foreseeable future.", "SAMHSA TIP 35 (2019) ch 1, stages of change"),
        ("definition", "In the contemplation stage, a person is ambivalent, weighing reasons to change against reasons not to, and may stay there for years.", "SAMHSA TIP 35 (2019) ch 1, stages of change"),
        ("definition", "In the preparation stage, a person intends to change very soon and begins to set goals and make commitments.", "SAMHSA TIP 35 (2019) ch 1, stages of change"),
        ("rule", "In the stages of change model, a return to the old behavior is treated as a learning opportunity, and most people do not go back to precontemplation.", "SAMHSA TIP 35 (2019) ch 1, recurrence"),
        None,  # F130 cut by the fact gate
        ("rule", "Readiness to change rests on two things: how important the change is to the client and how confident the client is of making it.", "SAMHSA TIP 35 (2019) ch 1, importance and confidence"),
    ]),
    ("BEH", "spirit and processes of MI", [
        ("rule", "The spirit of motivational interviewing has four elements: partnership, acceptance, compassion and evocation.", "SAMHSA TIP 35 (2019) ch 3, spirit of MI"),
        ("definition", "Evocation in motivational interviewing means drawing out the client's own motivations, values, strengths and resources.", "SAMHSA TIP 35 (2019) ch 3, spirit of MI"),
        ("sequence", "The four processes of motivational interviewing run in this order: engaging, focusing, evoking, planning.", "SAMHSA TIP 35 (2019) ch 3, four processes"),
        None,  # F135 cut by the fact gate
        ("rule", "Ambivalence, feeling two ways about a change, is normal and is not treated as denial or resistance.", "SAMHSA TIP 35 (2019) ch 3, ambivalence"),
        ("definition", "The righting reflex is the helper's urge to jump in and direct the client toward a change; it tends to produce sustain talk and discord.", "SAMHSA TIP 35 (2019) ch 3, righting reflex"),
        ("definition", "Discord is tension in the helping relationship, often set off by arguing, labeling or focusing too early.", "SAMHSA TIP 35 (2019) ch 3, discord"),
    ]),
    ("BEH", "OARS and reflections", [
        ("rule", "OARS stands for open questions, affirming, reflective listening and summarizing.", "SAMHSA TIP 35 (2019) ch 3, OARS"),
        ("rule", "In motivational interviewing, a statement that begins Tell me about counts as an open question.", "SAMHSA TIP 35 (2019) ch 3, open questions"),
        ("rule", "An affirmation is phrased with you, not I, and names the client's strengths or efforts; it differs from praise.", "SAMHSA TIP 35 (2019) ch 3, affirming"),
        ("definition", "A simple reflection repeats or paraphrases the client; a complex reflection uses different words to convey the underlying meaning or feeling.", "SAMHSA TIP 35 (2019) ch 3, reflective listening"),
        ("definition", "An amplified reflection accurately overstates the client's point, without sarcasm, which can move the client toward change talk.", "SAMHSA TIP 35 (2019) ch 3, reflective listening"),
        ("sequence", "A double-sided reflection states the client's sustain talk first and the change talk second, joined by and.", "SAMHSA TIP 35 (2019) ch 3, reflective listening"),
        ("number", "Each open question should be followed by at least one reflection, and preferably two or three.", "SAMHSA TIP 35 (2019) ch 3, reflective listening"),
    ]),
    ("BEH", "change talk and giving information", [
        None,  # F146 cut by the fact gate
        ("rule", "DARN change talk covers desire, ability, reasons and need.", "SAMHSA TIP 35 (2019) ch 3, DARN-CAT"),
        ("rule", "CAT change talk covers commitment, activation and taking steps.", "SAMHSA TIP 35 (2019) ch 3, DARN-CAT"),
        ("sign", "A client who says I could start is voicing ability; a client who says I have to stop is voicing need.", "SAMHSA TIP 35 (2019) ch 3, DARN-CAT examples"),
        None,  # F150 cut by the fact gate
        ("sequence", "Elicit-provide-elicit: ask permission and what the client already knows, give information neutrally in small chunks, then ask what the client makes of it.", "SAMHSA TIP 35 (2019) ch 3, elicit-provide-elicit"),
        ("definition", "Developing discrepancy means helping the client notice the gap between their own values or goals and their current behavior.", "SAMHSA TIP 35 (2019) ch 3, developing discrepancy"),
    ]),

    # ---- LAB: Food & Supplement Labels (chapter 19) ----
    ("LAB", "nutrition facts label", [
        ("rule", "A label's serving size reflects the amount people typically eat or drink; it is not a recommendation of how much to eat.", "FDA How to Understand the Nutrition Facts Label, serving size"),
        ("number", "On a food label, 5% Daily Value or less of a nutrient per serving is low, and 20% or more is high.", "FDA How to Understand the Nutrition Facts Label, percent Daily Value"),
        ("rule", "Vitamin D, calcium, iron and potassium must always appear on the Nutrition Facts label; other vitamins and minerals are voluntary unless added to the food or claimed.", "FDA Daily Value page, required nutrients"),
        ("rule", "Total sugars has no percent Daily Value, because no daily amount has been recommended for it.", "FDA How to Understand the Nutrition Facts Label, total sugars"),
        ("rule", "Trans fat has no percent Daily Value on the label.", "FDA How to Understand the Nutrition Facts Label, trans fat"),
        ("condition", "A percent Daily Value for protein is required only when the label makes a protein claim or the food is for children under 4.", "FDA How to Understand the Nutrition Facts Label, protein"),
        ("rule", "The percent Daily Value figures on a label do not add up to 100% down the column.", "FDA How to Understand the Nutrition Facts Label, percent Daily Value"),
        ("condition", "A dual-column label shows amounts per serving and per package, for certain packages larger than one serving that may be eaten in one or more sittings.", "FDA How to Understand the Nutrition Facts Label, dual-column labels"),
        ("number", "FDA general guide: 100 calories per serving of a packaged food is moderate, and 400 or more is high.", "FDA Interactive Nutrition Facts Label, Calories"),
        ("rule", "Ingredients are listed in descending order by weight, so the heaviest ingredient comes first.", "FDA Interactive Nutrition Facts Label; FDA Food Labeling Guide section 6"),
        ("number", "A food with fewer than 5 calories per serving may be labeled as zero calories, and less than 0.5 g of fat is shown as 0 g.", "FDA Food Labeling Guide section 7, rounding"),
    ]),
    ("LAB", "supplement labels and claims", [
        ("rule", "A supplement label with a structure/function claim must say that the FDA has not evaluated the statement and that the product is not intended to diagnose, treat, cure or prevent any disease.", "FDA Q&A on Dietary Supplements, claims"),
        ("condition", "A Supplement Facts panel lists the amount of each dietary ingredient per serving, except for the ingredients inside a proprietary blend.", "FDA Q&A on Dietary Supplements, labeling"),
        ("rule", "The firm decides a supplement's serving size and ingredient amounts; the FDA does not approve them.", "FDA Q&A on Dietary Supplements, serving sizes"),
        ("definition", "A structure/function claim describes an effect on the body's structure or function; a health claim links a substance to a reduced risk of disease.", "FDA Q&A on Dietary Supplements, claims"),
        None,  # F168 cut by the fact gate
        None,  # F169 cut by the fact gate
        ("rule", "A multivitamin/mineral supplement has no standard or regulatory definition, so its contents vary by maker.", "NIH ODS Multivitamin/mineral fact sheet, definition"),
    ]),

    # ---- DIE: Diets, Hot Topics & Weight Management (chapters 20 to 24) ----
    ("DIE", "popular diets", [
        ("definition", "By international consensus, intermittent fasting is repeated fasting periods of 48 hours or less, and it does not itself specify a calorie reduction.", "JISSN 2026 diet questions review, question 3"),
        ("rule", "Alternate-day fasting and time-restricted eating are both forms of intermittent fasting.", "JISSN 2026 diet questions review, question 3"),
        ("rule", "Over the long term, intermittent fasting and continuous calorie restriction give similar weight loss, so the choice rests on the client's preference.", "JISSN 2026 diet questions review, question 3"),
        ("definition", "The carnivore diet is defined by avoiding plant foods, which is different from restricting carbohydrate.", "JISSN 2026 diet questions review, question 10"),
        ("condition", "Carnivore meal plans supply almost no fiber, and fall short of calcium, magnesium and vitamin C unless fish or dairy is included.", "JISSN 2026 diet questions review, question 10"),
        ("rule", "No single macronutrient ratio is ideal; food quality and energy density matter more for long-term weight change.", "JISSN 2026 diet questions review, question 6"),
        ("rule", "Diets matched to a client's DNA test do not produce more fat loss than unmatched diets.", "JISSN 2026 diet questions review, question 8"),
    ]),
    ("DIE", "meal timing myths", [
        ("rule", "With the same calorie deficit, eating more meals a day does not produce more weight loss than eating fewer.", "JISSN 2026 diet questions review, question 15"),
        ("rule", "A protein-based snack before bed does not by itself cause fat gain or reduce overnight fat burning.", "JISSN 2026 diet questions review, question 9"),
        None,  # F180 cut by the fact gate
        ("rule", "Current evidence does not support different fasting plans for men and women.", "JISSN 2026 diet questions review, question 4"),
    ]),
    ("DIE", "weight change planning", [
        None,  # F182 cut by the fact gate
        ("condition", "Novice and intermediate trainees can gain lean mass and lose fat at the same time without a planned calorie surplus.", "JISSN 2026 diet questions review, question 1"),
        ("number", "A weight loss of 5% of body weight is considered clinically meaningful.", "JISSN 2026 diet questions review, question 7"),
        ("rule", "In people with overweight or obesity, most health benefits of a diet come from the weight loss itself, with diet composition a smaller influence.", "JISSN 2026 diet questions review, question 7"),
        ("rule", "Open Oregon nutrition text: the 3,500-calories-per-pound rule overstates weight loss, because the body lowers its energy expenditure as weight falls.", "Open Oregon Nutrition 2e, Energy Balance"),
        ("number", "Sports Medicine 2025 review of expert-group statements: athletes should keep energy availability at 30 kcal or more per kg of fat-free mass a day.", "Delany 2025 Sports Med scoping review, key points"),
        ("number", "Sports Medicine 2025 review of expert-group statements: athletes losing weight use a deficit of 250 to 1,000 kcal a day, for about 0.5 to 1.0 kg a week.", "Delany 2025 Sports Med scoping review, abstract"),
        None,  # F189 cut by the fact gate
    ]),
]

FACTS = []
TOPICS = {}
_n = 0
for _seg, _topic, _rows in GROUPS:
    for _row in _rows:
        _n += 1
        if _row is None:
            continue
        _typ, _text, _tag = _row
        _fid = "F%03d" % _n
        FACTS.append((_fid, _seg, _typ, _text, _tag))
        TOPICS[_fid] = _topic
