"""First-time Southern Nevada Health District Food Handler Safety Training Card.

"SNHD p. N" and "SNHD book" point to the English SNHD Food Handler Training Book. "SNHD Regs" is the
2023 Food Regulations. The other two sources are SNHD resource library pages listed in sources.md.
"""

FACTS = [
    ("F001", "HYG", "number", "SNHD specifies water at least 100°F to wet the hands for handwashing.", "SNHD p. 4 Proper Handwashing Technique, step 1"),
    ("F002", "HYG", "number", "SNHD assigns 10 to 15 seconds to vigorous rubbing during handwashing.", "SNHD p. 4 Proper Handwashing Technique, step 3"),
    ("F003", "HYG", "sequence", "SNHD directs workers to dry their hands and then use a paper towel to turn off a manual faucet.", "SNHD p. 4 Proper Handwashing Technique, steps 5 and 6"),
    ("F004", "HYG", "sequence", "For a hand cut that permits handwashing, SNHD directs workers to wash, apply a clean bandage and put on gloves.", "SNHD p. 4 Proper Handwashing Technique, cut on hand"),
    ("F006", "HYG", "condition", "SNHD treats ice for drinks as ready-to-eat food, so even freshly washed bare hands may not touch it.", "SNHD p. 4 No Bare Hand Contact with Ready-to-Eat Foods"),
    ("F007", "HYG", "rule", "SNHD accepts deli paper or wax paper as a barrier when handling ready-to-eat food.", "SNHD p. 4 No Bare Hand Contact with Ready-to-Eat Foods, physical barriers"),
    ("F008", "HYG", "condition", "SNHD allows a plain band ring but bars wrist jewelry and ornate or jeweled rings.", "SNHD p. 5 Uniforms, jewelry rows"),
    ("F010", "HYG", "condition", "SNHD lists vomiting, diarrhea and sore throat with fever as reportable. A sore throat or a fever by itself is not listed.", "SNHD book p. 5 Employee Health Policy"),
    ("F011", "HYG", "condition", "SNHD requires workers to report a diagnosis of hepatitis A, norovirus, Salmonella, typhoid fever, Shigella or Shiga toxin-producing E. coli to their employer.", "SNHD p. 5 Employee Health Policy, diagnosis list"),
    ("F012", "HYG", "number", "After vomiting or diarrhea, SNHD requires workers to be symptom-free for 24 hours without using medicine before returning to work.", "SNHD p. 5 Employee Health Policy, return to work"),
    ("F013", "HYG", "condition", "SNHD's symptom chart lists infected cuts or wounds on hands and arms beside vomiting, diarrhea, sore throat with fever and jaundice.", "SNHD book p. 5 Employee Health Policy"),
    ("F014", "REC", "condition", "SNHD makes a receiving exception for eggs and live shellstock at 45°F.", "SNHD p. 6 Approved Sources, Temperatures for Receiving TCS Food"),
    ("F015", "REC", "number", "SNHD requires refrigerated TCS food such as meat and cut lettuce to arrive at 41°F or below, while raw eggs may arrive at 45°F.", "SNHD Regs 3-202.1(A)"),
    ("F016", "REC", "number", "SNHD's receiving chart uses 135°F as the cutoff for hot TCS deliveries.", "SNHD p. 6 Approved Sources, Temperatures for Receiving TCS Food"),
    ("F017", "REC", "sign", "SNHD lists ice crystals or liquid inside a frozen food package as grounds to reject the delivery.", "SNHD p. 6 Approved Sources, Frozen Foods"),
    ("F019", "REC", "definition", "SNHD defines shellstock as raw mollusks still in their shells, such as clams, oysters and mussels.", "SNHD p. 14 Glossary, Shellstock"),
    ("F020", "REC", "number", "SNHD requires shellfish tags to be kept on file for 90 days, counted from the last sale out of the container.", "SNHD book p. 6 Shellstock Tags"),
    ("F021", "REC", "condition", "For fish subject to parasite controls and served raw or undercooked, SNHD requires supplier documents explaining how the fish was frozen or raised.", "SNHD p. 6 Approved Sources, Parasite Destruction for Some Fish"),
    ("F023", "REC", "rule", "SNHD places a refrigerator's thermometer in the warmest part of the unit.", "SNHD p. 12 Refrigerated Storage, thermometer callout"),
    ("F024", "REC", "number", "SNHD specifies at least six inches between the floor and stored food in a refrigerator.", "SNHD p. 12 Refrigerated Storage, floor clearance"),
    ("F025", "REC", "number", "SNHD requires refrigerated TCS food made on site to be dated and used within seven days.", "SNHD p. 12 Refrigerated Storage, TCS dating callout"),
    ("F027", "REC", "sequence", "SNHD places cleaned, prepared produce below cooked and ready-to-eat foods and above unwashed produce in its refrigerator chart.", "SNHD p. 12 Refrigerated Storage, top three levels"),
    ("F028", "REC", "sequence", "SNHD groups raw fish, seafood, whole muscle meat and eggs on the same refrigerator level above raw ground meats.", "SNHD p. 12 Refrigerated Storage, raw foods levels"),
    ("F029", "REC", "condition", "SNHD places raw stuffed foods with raw poultry on the lowest refrigerator shelf.", "SNHD p. 12 Refrigerated Storage, bottom level"),
    ("F030", "TMP", "condition", "SNHD includes cut lettuce among foods that require time and temperature control for safety (TCS).", "SNHD p. 14 Glossary, Time and Temperature Control for Safety"),
    ("F031", "TMP", "number", "SNHD sets 41°F as the upper limit when using temperature to hold TCS food cold.", "SNHD pp. 7-8 Holding Temperatures and Cooking chart, Cold holding"),
    ("F032", "TMP", "number", "SNHD sets 135°F as the lower limit when using temperature to hold TCS food hot.", "SNHD pp. 7-8 Holding Temperatures and Cooking chart, Hot holding"),
    ("F033", "TMP", "number", "Under the time control described by SNHD, food held at room temperature must be sold, served or discarded by the four-hour limit.", "SNHD p. 7 Holding Temperatures and p. 14 Glossary, Time as a Public Health Control"),
    ("F034", "TMP", "condition", "SNHD allows microwave thawing when the food is cooked completely in the microwave or moved immediately to conventional cooking.", "SNHD p. 7 Proper Thawing, In Microwave"),
    ("F035", "TMP", "rule", "SNHD's running-water thawing method requires full immersion in cold water flowing fast enough to float off loose particles, with food kept at or below 41°F.", "SNHD p. 7 Proper Thawing, Fully Submerged Under Cold Running Water"),
    ("F036", "TMP", "condition", "SNHD allows small frozen items to go straight into cooking with thawing as part of that process.", "SNHD p. 7 Proper Thawing, As Part of Cooking"),
    ("F037", "TMP", "number", "SNHD lists 165°F for fully cooking poultry and stuffed foods.", "SNHD p. 8 Cooking chart, 165°F row"),
    ("F038", "TMP", "number", "SNHD requires tenderized or injected meat and ground meat to reach 155°F, against 145°F for intact whole muscle meat.", "SNHD book p. 8 Cooking chart"),
    ("F039", "TMP", "number", "SNHD lists 145°F for fully cooking fish, seafood and intact whole muscle meat such as unstuffed beef steaks.", "SNHD p. 8 Cooking chart, 145°F row and roast footnote"),
    ("F040", "TMP", "condition", "SNHD lists 145°F for cooking raw shell eggs for immediate service and 155°F for eggs destined for hot holding.", "SNHD p. 8 Cooking chart, raw shell eggs in 145°F and 155°F rows"),
    ("F041", "TMP", "number", "SNHD lists 135°F for cooking fruit, vegetables and grains for hot holding.", "SNHD p. 8 Cooking chart, 135°F row"),
    ("F042", "TMP", "condition", "SNHD's chart gives two hours to reheat TCS food for hot holding, to 165°F for food made in house or 135°F for manufactured food.", "SNHD p. 8 Cooking chart, reheat entries at 165°F and 135°F"),
    ("F043", "TMP", "condition", "SNHD allows a whole muscle roast to cook at 130°F for 112 minutes as one option under the roast exception.", "SNHD p. 8 Cooking chart, roast footnote"),
    ("F044", "TMP", "condition", "SNHD requires both a customer request and a menu advisory before serving raw TCS foods undercooked.", "SNHD p. 8 Cooking, consumer advisory box and p. 13 Glossary, Consumer Advisory"),
    ("F045", "TMP", "number", "SNHD requires hot TCS food to cool from 135°F to 70°F within two hours.", "SNHD p. 9 Cooling Methods, stage one and p. 13 Glossary, Cooling"),
    ("F046", "TMP", "number", "SNHD allows the next four hours to cool TCS food from 70°F to 41°F, with a six-hour total limit.", "SNHD p. 9 Cooling Methods, stage two and p. 13 Glossary, Cooling"),
    ("F047", "TMP", "rule", "SNHD recommends dividing hot food among shallow pans before refrigerating it as one way to speed cooling.", "SNHD p. 9 Cooling Methods, shallow pans"),
    ("F048", "TMP", "rule", "SNHD directs cooks to put the calibrated and sanitized thermometer stem in the thickest part of food away from bones.", "SNHD p. 8 Cooking, thermometer placement"),
    ("F049", "TMP", "condition", "SNHD calls for thermometer calibration when the thermometer is new, regularly thereafter and whenever it is dropped.", "SNHD p. 9 Thermometer Calibration, frequency"),
    ("F050", "TMP", "sequence", "For ice-water calibration, SNHD specifies stirring and waiting 30 seconds before adjusting the stem thermometer to 32°F.", "SNHD p. 9 Steps for Proper Calibration of Stem Thermometer, steps 4 and 5"),
    ("F051", "TMP", "number", "SNHD's ice-water calibration diagram shows at least two inches of thermometer stem immersed.", "SNHD p. 9 Thermometer Calibration, ice-water diagram"),
    ("F053", "SAN", "rule", "SNHD prohibits storing anything in ice intended for consumption.", "SNHD p. 10 Cross Contamination, ice storage"),
    ("F054", "SAN", "number", "For utensil storage in standing water, SNHD specifies 41°F or below or 135°F or above.", "SNHD p. 11 Other Sources of Contamination, Utensil Storage"),
    ("F055", "SAN", "rule", "SNHD directs workers to store utensils with handles pointing in the same direction.", "SNHD p. 11 Other Sources of Contamination, Utensil Storage"),
    ("F056", "SAN", "condition", "SNHD lists running water as an alternative to temperature-controlled standing water for utensil storage.", "SNHD p. 11 Other Sources of Contamination, Utensil Storage"),
    ("F057", "SAN", "number", "SNHD calls for cleaning and sanitizing equipment in continuous use at least every four hours and sooner if needed.", "SNHD p. 10 Cleaning & Sanitizing, in-use equipment"),
    ("F058", "SAN", "rule", "SNHD lists chlorine and quaternary ammonia as approved types of sanitizer for food-service buckets.", "SNHD p. 10 Cleaning & Sanitizing, Sanitizer Buckets"),
    ("F060", "SAN", "condition", "SNHD calls for keeping a wiping cloth in a sanitizer bucket during food preparation or service.", "SNHD p. 10 Cleaning & Sanitizing, Sanitizer Buckets"),
    ("F061", "SAN", "sequence", "SNHD's manual warewashing sequence is scrape, wash, rinse, sanitize and air dry.", "SNHD p. 10 Cleaning & Sanitizing, Three-Compartment Sink"),
    ("F062", "SAN", "number", "SNHD specifies soapy water at least 110°F for the wash step in a three-compartment sink.", "SNHD p. 10 Cleaning & Sanitizing, Three-Compartment Sink diagram"),
    ("F063", "SAN", "number", "SNHD requires food-contact surfaces to reach at least 160°F in a high-temperature dish machine.", "SNHD p. 10 Cleaning & Sanitizing, Dish Machines"),
    ("F064", "SAN", "rule", "SNHD lists a min-max thermometer or temperature-sensitive tape to check a high-temperature dish machine.", "SNHD p. 10 Cleaning & Sanitizing, Dish Machines"),
    ("F065", "SAN", "sequence", "SNHD directs workers to remove the outer leaves of lettuce and spinach, pull the leaves completely apart and rinse thoroughly under running water.", "SNHD p. 11 Other Sources of Contamination, Washing Produce"),
    ("F066", "SAN", "sign", "SNHD identifies small black specks on walls and floors as a possible sign of cockroach droppings.", "SNHD p. 11 Pest Control, signs of infestation"),
    ("F067", "SAN", "number", "Under SNHD guidance, finding a single rodent in a facility triggers immediate pest control consultation.", "SNHD p. 11 Pest Control, single rodent"),
    ("F068", "SAN", "condition", "SNHD extends the ban on eating, drinking and smoking to areas used for washing equipment and utensils.", "SNHD p. 11 Smoking/Eating in Kitchen"),
    ("F070", "HYG", "number", "SNHD regulations set at least 20 seconds for the whole procedure of cleaning the hands and exposed arms, including 10 to 15 seconds of rubbing.", "SNHD Regs 2-301.2(A) and (B)(3)"),
    ("F072", "HYG", "rule", "SNHD accepts an approved automatic handwashing facility in place of a hand sink but bars washing hands in food preparation, warewashing and service sinks.", "SNHD Regs 2-301.4"),
    ("F073", "HYG", "sequence", "SNHD allows hand antiseptic only on hands that have already been washed by the full procedure.", "SNHD Regs 2-301.5(A)(3)"),
    ("F075", "HYG", "condition", "SNHD's jewelry ban during food preparation covers medical information jewelry on the arms and hands.", "SNHD Regs 2-303"),
    ("F076", "HYG", "rule", "SNHD bars employees from wearing aprons into toilet facilities.", "SNHD Regs 2-304"),
    ("F080", "HYG", "condition", "SNHD bars anyone who cannot wash their hands because of a wound, splint, bandage or brace from working with food.", "SNHD book p. 4 Proper Handwashing Technique"),
    ("F081", "HYG", "condition", "SNHD lists jaundice among the symptoms workers must report to their employer.", "SNHD book p. 3 Foodborne illness risk factors and p. 5 Employee Health Policy"),
    ("F083", "HYG", "condition", "SNHD exempts washing fruits and vegetables from its ban on bare hand contact with exposed ready-to-eat food.", "SNHD Regs 3-301.1(B)"),
    ("F085", "HYG", "condition", "SNHD requires single-use gloves to be used for one task and discarded when interruptions occur, and hands to be washed before new gloves go on.", "SNHD Regs 3-304.5(A) and 2-301.3(H)"),
    ("F086", "HYG", "condition", "SNHD allows a fabric slash-resistant glove to touch food that will be cooked, but with ready-to-eat food it needs a smooth nonabsorbent or single-use glove over it.", "SNHD Regs 3-304.5(B) and (C)"),
    ("F110", "REC", "number", "SNHD limits the air temperature in refrigerated equipment storing raw shell eggs to 45°F.", "SNHD Regs 3-501.6(B)"),
    ("F111", "REC", "sequence", "SNHD requires a shellstock tag to stay on its container until the container is empty.", "SNHD Regs 3-203.2(A)"),
    ("F112", "REC", "number", "SNHD counts the 90 calendar days for keeping a shellstock tag from the date the last shellstock in the container was sold or served.", "SNHD Regs 3-203.2(B) and (C)"),
    ("F116", "REC", "sign", "SNHD's receiving guide says to reject cans that are dented, swollen or leaking.", "SNHD book p. 6 Overall Wholesomeness"),
    ("F120", "REC", "condition", "SNHD requires the common name on working containers of removed ingredients such as flour, salt and sugar, except food that is unmistakably recognized such as dry pasta.", "SNHD Regs 3-302.2"),
    ("F123", "REC", "number", "SNHD counts the day of preparation as day one of the seven-day limit for refrigerated ready-to-eat TCS food.", "SNHD Date Labeling, How long can I keep TCS food?"),
    ("F124", "REC", "condition", "SNHD dates a mixed dish from its oldest refrigerated TCS ingredient.", "SNHD Regs 3-501.7(C)"),
    ("F125", "REC", "number", "SNHD stops the seven-day count while food is frozen and resumes it on thawing.", "SNHD Date Labeling, Can the food be frozen and kept longer?"),
    ("F127", "REC", "condition", "SNHD ends date-marked food at day seven or at the manufacturer's safety-based use-by date, whichever comes first, with opening day as day one.", "SNHD Regs 3-501.7(B)(2)"),
    ("F128", "REC", "condition", "SNHD requires refrigerated ready-to-eat TCS food that needs a date mark to be discarded when its container has no date.", "SNHD Regs 3-501.8(A)(2)"),
    ("F130", "REC", "sequence", "SNHD's refrigerator chart puts unwashed produce on the level directly above raw fish, seafood, whole muscle meat and eggs.", "SNHD book p. 12 Refrigerated Storage"),
    ("F132", "REC", "condition", "SNHD lets commercially processed and packaged raw animal food sit above commercially processed and packaged ready-to-eat food only when both are frozen.", "SNHD Regs 3-302.1(A)(1)(d)"),
    ("F138", "REC", "number", "SNHD sets a minimum of seven days for freezing fish at -4°F to destroy parasites before raw service.", "SNHD Regs 3-402.1(A)(1)"),
    ("F148", "REC", "condition", "SNHD allows cut raw vegetables such as celery or carrot sticks to be immersed in ice or water in storage.", "SNHD Regs 3-303.2(B) and (C)"),
    ("F150", "TMP", "condition", "SNHD requires raw animal foods cooked in a microwave to reach at least 165°F throughout.", "SNHD Regs 3-401.2(C)"),
    ("F151", "TMP", "number", "SNHD requires raw animal food cooked in a microwave to stand covered for two minutes afterward.", "SNHD Regs 3-401.2(D)"),
    ("F152", "TMP", "number", "SNHD regulations limit running water used for thawing to 70°F.", "SNHD Regs 3-501.3(B)(1)"),
    ("F153", "TMP", "number", "SNHD requires intact chops, steaks and fish cooked to 145°F to hold that temperature for 15 seconds.", "SNHD Regs 3-401.1(A)(1)"),
    ("F154", "TMP", "number", "SNHD regulations require ground meat cooked to 155°F to hold that temperature for 17 seconds.", "SNHD Regs 3-401.1(A)(2)"),
    ("F156", "TMP", "number", "SNHD allows four hours to chill TCS food made from room-temperature ingredients to 41°F.", "SNHD Regs 3-501.4(B)"),
    ("F157", "TMP", "condition", "SNHD requires containers of cooling food to be loosely covered, or uncovered if protected from overhead contamination.", "SNHD Regs 3-501.5(B)(2)"),
    ("F158", "TMP", "number", "Under SNHD's four-hour time control, food is marked with the time four hours after it leaves temperature control.", "SNHD Regs 3-501.9(B)(3)"),
    ("F160", "TMP", "number", "Food that has been in cold holding must be 41°F or less when it leaves the refrigerator to start SNHD's four-hour time control.", "SNHD Regs 3-501.9(B)(1)"),
    ("F161", "TMP", "condition", "SNHD allows roasts cooked by its roast time and temperature chart to be hot held at 130°F.", "SNHD Regs 3-501.6(A)(1)"),
    ("F162", "TMP", "rule", "SNHD tells cooks not to use equipment intended only for hot holding to cook food, and to reheat with proper equipment.", "SNHD book p. 8 Cooking"),
    ("F165", "TMP", "sequence", "For calibration, SNHD fills the container completely with ice and then adds clean water so that the ice does not float.", "SNHD book p. 9 Steps for Proper Calibration, steps 1 and 2"),
    ("F171", "TMP", "condition", "SNHD requires comminuted fish, such as fish ground for patties, to be cooked to 155°F for 17 seconds.", "SNHD Regs 3-401.1(A)(2)"),
    ("F172", "TMP", "condition", "SNHD bars undercooked comminuted (ground) meat from a children's menu.", "SNHD Regs 3-401.1(D)(2)"),
    ("F187", "TMP", "number", "SNHD defines the temperature danger zone as between 41°F and 135°F.", "SNHD book p. 8 Cooking chart"),
    ("F188", "TMP", "condition", "SNHD allows cooked, refrigerated food prepared for an individual order's immediate service to be served at any temperature.", "SNHD Regs 3-402.3"),
    ("F191", "TMP", "number", "SNHD regulations require poultry to be at 165°F for less than one second, meaning it is done as soon as it reaches 165°F.", "SNHD Regs 3-401.1(A)(3)"),
    ("F200", "SAN", "number", "SNHD sets chlorine sanitizer at 50 to 100 ppm.", "SNHD Cleaning and Sanitizing, What are the approved sanitizer solutions?"),
    ("F201", "SAN", "number", "SNHD gives chlorine sanitizer at least a 10-second soak on food-contact surfaces.", "SNHD Cleaning and Sanitizing, What are the approved sanitizer solutions?"),
    ("F202", "SAN", "condition", "SNHD says not to use splashless, scented, non-chlorine or color-safe bleach as a sanitizer.", "SNHD Cleaning and Sanitizing, What are the approved sanitizer solutions?"),
    ("F203", "SAN", "number", "SNHD lists quaternary ammonia sanitizer at 200 ppm or the manufacturer's stated level.", "SNHD Cleaning and Sanitizing, What are the approved sanitizer solutions?"),
    ("F209", "SAN", "condition", "SNHD requires cloths used for wiping food spills from tableware during service to be kept dry.", "SNHD Regs 3-304.4(A)"),
    ("F211", "SAN", "rule", "SNHD requires clean equipment and utensils to be stored covered or inverted.", "SNHD Regs 4-903.1(B)(2)"),
    ("F213", "SAN", "rule", "SNHD requires a utensil left in food between uses to have its handle above the top of the food and the container.", "SNHD Regs 3-304.2(A)"),
    ("F214", "SAN", "number", "SNHD requires iced tea dispensers to be cleaned at least every 24 hours.", "SNHD Regs 4-602.1(E)(2)"),
    ("F226", "SAN", "rule", "SNHD bars household-use pesticides in food facilities and leaves restricted-use pesticides to a licensed pest control operator.", "SNHD book p. 11 Pest Control"),
    ("F229", "SAN", "condition", "SNHD tells a food establishment to close itself and contact the Health District after a sewage backup or loss of water.", "SNHD book p. 3 About This Book"),
    ("F232", "SAN", "sequence", "SNHD requires fruits and vegetables to be washed before they are cut.", "SNHD Regs 3-302.5(A)"),
    ("F103", "HYG", "number", "SNHD food handlers report eating food implicated in a confirmed norovirus outbreak within the past 48 hours.", "SNHD Regs 2-201.1(A)(4) and (E)"),
    ("F104", "HYG", "number", "SNHD food handlers report eating food implicated in a confirmed hepatitis A outbreak within the past 30 calendar days.", "SNHD Regs 2-201.1(A)(4) and (E)"),
    ("F105", "HYG", "number", "SNHD food handlers report eating food implicated in a confirmed Shigella or Shiga toxin-producing E. coli outbreak within the past three calendar days.", "SNHD Regs 2-201.1(A)(4) and (E)"),
    ("F193", "TMP", "number", "SNHD's roast chart requires a whole meat roast at 145°F to stay there for four minutes.", "SNHD Regs 3-401.1(B)(1)"),
    ("F230", "SAN", "number", "SNHD requires hot water used to sanitize by hand to stay at 171°F or above.", "SNHD Regs 4-501.11 and 4-702(A)"),
    ("F231", "SAN", "number", "SNHD requires items sanitized by hand in hot water to stay immersed for at least 30 seconds.", "SNHD Regs 4-702(A)"),
    ("F233", "SAN", "number", "SNHD regulations require at least 30 seconds of contact for chemical sanitizers other than chlorine. Chlorine needs 10 seconds, or 7 at certain strengths and temperatures.", "SNHD Regs 4-702(C)"),
    ("F234", "SAN", "number", "SNHD requires microwave oven cavities and door seals to be cleaned at least every 24 hours.", "SNHD Regs 4-602.2(B)"),
    ("F236", "SAN", "number", "SNHD requires wet wiping cloths to be laundered daily.", "SNHD Regs 4-802(D)"),
    ("F237", "SAN", "number", "SNHD requires clean equipment and utensils to be stored at least 6 inches above the floor.", "SNHD Regs 4-903.1(A)(3)"),
    ("F107", "HYG", "number", "SNHD food handlers report eating food implicated in a confirmed typhoid fever outbreak within the past 14 calendar days.", "SNHD Regs 2-201.1(A)(4) and (E)"),
    ("F246", "SAN", "condition", "SNHD bars cloth drying of sanitized utensils but allows air-dried utensils to be polished with a clean, dry cloth.", "SNHD Regs 4-901.1(B)"),
]

TOPICS = {
    **dict.fromkeys(("F001", "F002", "F003", "F004", "F070", "F072", "F073", "F080",), "Handwashing and hand injuries"),
    **dict.fromkeys(("F006", "F007", "F008", "F075", "F076", "F083", "F085", "F086",), "Ready-to-eat foods and personal hygiene"),
    **dict.fromkeys(("F010", "F011", "F012", "F013", "F081", "F103", "F104", "F105", "F107",), "Reporting illness and returning to work"),
    **dict.fromkeys(("F014", "F015", "F016", "F017", "F116",), "Delivery temperatures and acceptance"),
    **dict.fromkeys(("F019", "F020", "F021", "F111", "F112", "F138",), "Source checks and records"),
    **dict.fromkeys(("F023", "F024", "F025", "F027", "F028", "F029", "F110", "F120", "F130", "F132", "F148",), "Refrigerated storage"),
    **dict.fromkeys(("F030", "F031", "F032", "F033", "F158", "F160", "F161", "F187",), "Holding food and using time controls"),
    **dict.fromkeys(("F034", "F035", "F036", "F152",), "Thawing"),
    **dict.fromkeys(("F037", "F038", "F039", "F040", "F041", "F042", "F043", "F044", "F150", "F151", "F153", "F154", "F162", "F171", "F172", "F188", "F191", "F193",), "Cooking and reheating"),
    **dict.fromkeys(("F045", "F046", "F047", "F156", "F157",), "Cooling"),
    **dict.fromkeys(("F048", "F049", "F050", "F051", "F165",), "Thermometer use and calibration"),
    **dict.fromkeys(("F053", "F054", "F055", "F056", "F065", "F066", "F067", "F068", "F211", "F213", "F226", "F229", "F232", "F237", "F246",), "Cross-contamination, pests and utensils"),
    **dict.fromkeys(("F057", "F058", "F060", "F061", "F062", "F063", "F064", "F200", "F201", "F202", "F203", "F209", "F214", "F230", "F231", "F233", "F234", "F236",), "Cleaning and sanitizing"),
    **dict.fromkeys(("F123", "F124", "F125", "F127", "F128",), "Date marking"),
}

EVIDENCE = {
    "F001": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 4 Proper Handwashing Technique, step 1", "quote": "WET HANDS with warm water (min. 100°F)"},
    ],
    "F002": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 4 Proper Handwashing Technique, step 3", "quote": "RUB VIGOROUSLY 5 RINSE 6 DRY for 10–15 seconds"},
    ],
    "F003": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 4 Proper Handwashing Technique, steps 5 and 6", "quote": "6 DRY for 10–15 seconds"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 4 Proper Handwashing Technique, steps 5 and 6", "quote": "TURN OFF WATER with paper towel"},
    ],
    "F004": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 4 Proper Handwashing Technique, cut on hand", "quote": "If you have a cut on your hand, wash your hands, put on a clean bandage, and wear gloves."},
    ],
    "F006": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 4 No Bare Hand Contact with Ready-to-Eat Foods", "quote": "Ready-to-eat foods cannot be handled with bare hands."},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 4 No Bare Hand Contact with Ready-to-Eat Foods", "quote": "These germs cannot be fully removed by proper handwashing alone. Ready-to-eat foods include cooked food, raw fruits and vegetables, baked goods, snack foods, and ice."},
    ],
    "F007": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 4 No Bare Hand Contact with Ready-to-Eat Foods, physical barriers", "quote": "Physical barriers include deli/wax paper, gloves, and utensils such as tongs, scoops, and spatulas."},
    ],
    "F008": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 5 Uniforms, jewelry rows", "quote": "O Wrist jewelry O Ornate or jeweled ring"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 5 Uniforms, jewelry rows", "quote": "P No wrist jewelry P Plain band ring"},
    ],
    "F010": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 5 Employee Health Policy", "quote": "or if you have any of the following symptoms:"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 5 Employee Health Policy", "quote": "VOMITING DIARRHEA SORE THROAT WITH A FEVER"},
    ],
    "F011": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 5 Employee Health Policy, diagnosis list", "quote": "Tell your employer if you have been diagnosed with Salmonella, Typhoid Fever, Shigella, Shiga toxin producing E. coli, Hepatitis A, or Norovirus"},
    ],
    "F012": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 5 Employee Health Policy, return to work", "quote": "YOU CANNOT WORK AGAIN UNTIL SYMPTOM-FREE FOR 24 HOURS WITHOUT THE USE OF MEDICINE."},
    ],
    "F013": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 5 Employee Health Policy", "quote": "or if you have any of the following symptoms:"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 5 Employee Health Policy", "quote": "VOMITING DIARRHEA SORE THROAT WITH A FEVER"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 5 Employee Health Policy", "quote": "INFECTED CUTS OR WOUNDS JAUNDICE on hands and arms"},
    ],
    "F014": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 6 Approved Sources, Temperatures for Receiving TCS Food", "quote": "It is acceptable to receive eggs and live shellstock at 45°F"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 6 Approved Sources, Temperatures for Receiving TCS Food", "quote": "Raw, in-shell molluscan shellstock such as clams, oysters, or mussels."},
    ],
    "F015": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-202.1(A)", "quote": "A food establishment must reject delivery of refrigerated TCS food, unless it is delivered at a temperature of 41 °F (5 °C) or below"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 6 Temperatures for receiving TCS food", "quote": "It is acceptable to receive eggs and live shellstock at 45°F"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 6 Temperatures for receiving TCS food", "quote": "such as meat, fish, eggs, milk, and cut lettuce."},
    ],
    "F016": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 6 Approved Sources, Temperatures for Receiving TCS Food", "quote": "135°F Hot foods hot (above 135°F)"},
    ],
    "F017": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 6 Approved Sources, Frozen Foods", "quote": "Reject frozen foods that have ice crystals or liquids in the packages."},
    ],
    "F019": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 14 Glossary, Shellstock", "quote": "Shellstock Raw, in-shell molluscan shellstock such as clams, oysters, or mussels."},
    ],
    "F020": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 6 Shellstock Tags", "quote": "Shellfish tags must be kept on file for 90 days."},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-203.2(B) and (C)", "quote": "The date when the last shellstock from the container is sold or served must be recorded on the tag or label."},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-203.2(B) and (C)", "quote": "retaining tags or labels for 90 calendar days from the date that is recorded on the tag or label"},
    ],
    "F021": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 6 Approved Sources, Parasite Destruction for Some Fish", "quote": "Fish served undercooked or raw must have documents from the supplier explaining how the fish is frozen or raised."},
    ],
    "F023": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 12 Refrigerated Storage, thermometer callout", "quote": "Place a thermometer in the warmest part of the unit."},
    ],
    "F024": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 12 Refrigerated Storage, floor clearance", "quote": "Store at least six inches above the floor."},
    ],
    "F025": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 12 Refrigerated Storage, TCS dating callout", "quote": "TCS foods prepared in the facility must be dated and used within seven days."},
    ],
    "F027": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 12 Refrigerated Storage, top three levels", "quote": "Cooked and ready-to-eat foods Cleaned, prepared fruits and vegetables Unwashed fruits and vegetables"},
    ],
    "F028": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 12 Refrigerated Storage, raw foods levels", "quote": "Raw fish, seafood, whole muscle meat, and eggs Raw ground meats"},
    ],
    "F029": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 12 Refrigerated Storage, bottom level", "quote": "Raw chicken, turkey, poultry, and stuffed foods"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 12 Refrigerated Storage, bottom level", "quote": "Raw fish, seafood, whole muscle meat, and eggs Raw ground meats"},
    ],
    "F030": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 14 Glossary, Time and Temperature Control for Safety", "quote": "Food that requires time and temperature control for safety to limit pathogenic microorganism growth or toxin formation, such as meat, fish, eggs, milk, and cut lettuce."},
    ],
    "F031": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "pp. 7-8 Holding Temperatures and Cooking chart, Cold holding", "quote": "BETWEEN 41°F and 135°F 41°F • Cold holding"},
    ],
    "F032": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "pp. 7-8 Holding Temperatures and Cooking chart, Hot holding", "quote": "Reheat of manufactured TCS foods within two hours • Hot holding DANGER ZONE • BETWEEN 41°F and 135°F"},
    ],
    "F033": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 7 Holding Temperatures and p. 14 Glossary, Time as a Public Health Control", "quote": "TCS foods held at room temperature should be held for a limited amount of time and then discarded."},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 7 Holding Temperatures and p. 14 Glossary, Time as a Public Health Control", "quote": "Food held using this procedure must be served, sold, or discarded after four hours."},
    ],
    "F034": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 7 Proper Thawing, In Microwave", "quote": "Transfer immediately to a conventional cooking process or cook completely in the microwave."},
    ],
    "F035": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 7 Proper Thawing, Fully Submerged Under Cold Running Water", "quote": "Ensure running water flows fast enough to remove and float off loose particles. Ensure all portions of food are fully submerged under water. Running water should be cold; food should not rise above 41°F."},
    ],
    "F036": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 7 Proper Thawing, As Part of Cooking", "quote": "Take directly from frozen to cooking. This is great for foods that are small."},
    ],
    "F037": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart, 165°F row", "quote": "165°F • Reheat of TCS foods made in house for hot holding within two hours"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart, 165°F row", "quote": "Poultry: chicken, duck, turkey • Stuffed Foods 155°F"},
    ],
    "F038": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart", "quote": "155°F • Tenderized/injected and ground meats"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart", "quote": "145°F • Whole muscle meat* • Fish and seafood"},
    ],
    "F039": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart, 145°F row and roast footnote", "quote": "145°F • Whole muscle meat* • Fish and seafood"},
    ],
    "F040": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart, raw shell eggs in 145°F and 155°F rows", "quote": "155°F • Tenderized/injected and ground meats"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart, raw shell eggs in 145°F and 155°F rows", "quote": "Raw shell eggs for hot holding 145°F • Whole muscle meat* • Fish and seafood • Raw shell eggs for immediate service"},
    ],
    "F041": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart, 135°F row", "quote": "135°F • Fruits, vegetables, and grains cooked for hot holding"},
    ],
    "F042": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart, reheat entries at 165°F and 135°F", "quote": "165°F • Reheat of TCS foods made in house for hot holding within two hours"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart, reheat entries at 165°F and 135°F", "quote": "135°F • Fruits, vegetables, and grains cooked for hot holding • Reheat of manufactured TCS foods within two hours"},
    ],
    "F043": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart, roast footnote", "quote": "Roasts can be cooked to 130°F for 112 minutes or per roast cook chart."},
    ],
    "F044": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking, consumer advisory box and p. 13 Glossary, Consumer Advisory", "quote": "RAW TCS FOODS CAN ONLY BE UNDER-COOKED IF THE CUSTOMER ORDERS IT THAT WAY AND THERE IS A CONSUMER ADVISORY ON THE MENU."},
    ],
    "F045": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 9 Cooling Methods, stage one and p. 13 Glossary, Cooling", "quote": "135°F to 70°F in two hours and 70°F to 41°F in the next four hours"},
    ],
    "F046": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 9 Cooling Methods, stage two and p. 13 Glossary, Cooling", "quote": "135°F to 70°F in two hours and 70°F to 41°F in the next four hours (not to exceed six hours total)."},
    ],
    "F047": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 9 Cooling Methods, shallow pans", "quote": "dividing hot foods into shallow pans and then placing them into a refrigerator."},
    ],
    "F048": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking, thermometer placement", "quote": "Use a calibrated and sanitized stem thermometer to check food temperatures. Insert the thermometer into the thickest part of the food away from bones"},
    ],
    "F049": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 9 Thermometer Calibration, frequency", "quote": "Calibrate each thermometer regularly, as well as when it is new, and any time the thermometer is dropped."},
    ],
    "F050": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 9 Steps for Proper Calibration of Stem Thermometer, steps 4 and 5", "quote": "4. Stir well. 5. Allow 30 seconds before adjusting to 32°F."},
    ],
    "F051": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 9 Thermometer Calibration, ice-water diagram", "quote": "3. Immerse thermometer. 4. Stir well."},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 9 Thermometer Calibration, ice-water diagram", "quote": "BOOK 2\" Minimum FOOD CONTAMINATION"},
    ],
    "F053": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 10 Cross Contamination, ice storage", "quote": "Not storing anything in ice that will be consumed."},
    ],
    "F054": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 11 Other Sources of Contamination, Utensil Storage", "quote": "In water that is 41°F or below, 135°F or above"},
    ],
    "F055": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 11 Other Sources of Contamination, Utensil Storage", "quote": "With handles pointing in the same direction."},
    ],
    "F056": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 11 Other Sources of Contamination, Utensil Storage", "quote": "In water that is 41°F or below, 135°F or above • Under running water"},
    ],
    "F057": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 10 Cleaning & Sanitizing, in-use equipment", "quote": "When in use, clean and sanitize utensils and equipment every four hours."},
    ],
    "F058": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 10 Cleaning & Sanitizing, Sanitizer Buckets", "quote": "Chlorine and Quaternary Ammonia (Quats) are types of approved sanitizers."},
    ],
    "F060": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 10 Cleaning & Sanitizing, Sanitizer Buckets", "quote": "Keep a cloth stored in a sanitizer bucket anytime there is food service or preparation."},
    ],
    "F061": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 10 Cleaning & Sanitizing, Three-Compartment Sink", "quote": "five steps: pre-wash (scrape), wash, rinse, sanitize, and air dry."},
    ],
    "F062": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 10 Cleaning & Sanitizing, Three-Compartment Sink diagram", "quote": "Hot soapy water at least 110°F"},
    ],
    "F063": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 10 Cleaning & Sanitizing, Dish Machines", "quote": "Surface temperature of food contact surfaces in a high temperature machine must reach at least 160°F."},
    ],
    "F064": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 10 Cleaning & Sanitizing, Dish Machines", "quote": "Measure temperature of high temperature dish machine by using a min-max thermometer or temperature-sensitive tape."},
    ],
    "F065": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 11 Other Sources of Contamination, Washing Produce", "quote": "Remove outer leaves and pull lettuce and spinach completely apart. Rinse thoroughly."},
    ],
    "F066": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 11 Pest Control, signs of infestation", "quote": "cockroach feces (small black specks) on walls and floors."},
    ],
    "F067": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 11 Pest Control, single rodent", "quote": "A single rodent in a facility requires immediate pest control consultation."},
    ],
    "F068": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 11 Smoking/Eating in Kitchen", "quote": "Prohibit eating, smoking, and drinking while preparing or serving food, while in areas used for preparing or serving food, or while in areas used for washing equipment and utensils."},
    ],
    "F070": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-301.2(A) and (B)(3)", "quote": "food handlers must clean their hands and exposed portions of their arms for at least 20 seconds, using a cleaning compound in a handwashing sink"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-301.2(A) and (B)(3)", "quote": "Rub together vigorously for at least 10 to 15 seconds while"},
    ],
    "F072": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-301.4", "quote": "Food handlers must clean their hands and exposed portions of their arms in a designated handwashing sink or approved automatic handwashing facility and must not clean their hands in a sink used for food preparation or warewashing or in a service sink"},
    ],
    "F073": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-301.5(A)(3)", "quote": "Be applied only to hands and exposed portions of arms that are cleaned as specified under § 2-301.2."},
    ],
    "F075": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-303", "quote": "Except for a plain ring such as a wedding band, while preparing food, food handlers may not wear jewelry including medical information jewelry on their arms and hands."},
    ],
    "F076": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-304", "quote": "Employee aprons must not be worn into toilet facilities."},
    ],
    "F080": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 4 Proper Handwashing Technique", "quote": "If you can’t wash your hands because of a wound, splint, bandage, or brace, you cannot work with food."},
    ],
    "F081": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 3 Foodborne illness risk factors and p. 5 Employee Health Policy", "quote": "symptoms: vomiting, diarrhea, sore throat with a fever, infected cuts on the hands, and jaundice"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 3 Foodborne illness risk factors and p. 5 Employee Health Policy", "quote": "or if you have any of the following symptoms:"},
    ],
    "F083": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-301.1(B)", "quote": "Except when washing fruits and vegetables as specified under § 3-302.5 or as specified in ¶¶ (D) and (E), food handlers must not contact exposed, ready-to-eat food with their bare hands or arms"},
    ],
    "F085": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-304.5(A) and 2-301.3(H)", "quote": "single-use gloves must be used for only one task such as working with ready-to-eat food or with raw animal food, used for no other purpose, and discarded when damaged or soiled, or when interruptions occur in the operation."},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-304.5(A) and 2-301.3(H)", "quote": "Before donning gloves to initiate a task that involves working with food"},
    ],
    "F086": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-304.5(B) and (C)", "quote": "slash-resistant gloves that are used to protect the hands during operations requiring cutting must be used in direct contact only with food that is subsequently cooked"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-304.5(B) and (C)", "quote": "Slash-resistant gloves may be used with ready-to-eat food that will not be subsequently cooked if the slash-resistant gloves have a smooth, durable, and nonabsorbent outer surface; or if the slash-resistant gloves are covered with a smooth, durable, nonabsorbent glove, or a single-use glove."},
    ],
    "F110": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.6(B)", "quote": "Raw shell eggs must be stored in refrigerated equipment that maintains an ambient air temperature of 45 °F (7 °C) or below."},
    ],
    "F111": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-203.2(A)", "quote": "shellstock tags or labels must remain attached to the container in which the shellstock are received until the container is empty."},
    ],
    "F112": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-203.2(B) and (C)", "quote": "The date when the last shellstock from the container is sold or served must be recorded on the tag or label."},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-203.2(B) and (C)", "quote": "retaining tags or labels for 90 calendar days from the date that is recorded on the tag or label"},
    ],
    "F116": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 6 Overall Wholesomeness", "quote": "Reject cans that are dented, swollen, or leaking."},
    ],
    "F120": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-302.2", "quote": "Except for containers holding food that can be readily and unmistakably recognized such as dry pasta, working containers holding food or food ingredients that are removed from their original packages for use in the food establishment, such as cooking oils, flour, herbs, potato flakes, salt, spices, and sugar must be identified with the common name of the food."},
    ],
    "F123": [
        {"url": "https://www.southernnevadahealthdistrict.org/permits-and-regulations/2023-food-regulations/food-establishment-resource-library/frequently-asked-questions-ferl/date-labeling-of-time-temperature-control-for-safety-tcs-food/", "edition": "SNHD resource library, updated June 3, 2020", "locator": "How long can I keep TCS food?", "quote": "The date a product is opened or prepared counts as day one and it can be kept for an additional six days."},
    ],
    "F124": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.7(C)", "quote": "subsequently combined with additional ingredients or portions of food must retain the date marking of the earliest-prepared or first- prepared ingredient."},
    ],
    "F125": [
        {"url": "https://www.southernnevadahealthdistrict.org/permits-and-regulations/2023-food-regulations/food-establishment-resource-library/frequently-asked-questions-ferl/date-labeling-of-time-temperature-control-for-safety-tcs-food/", "edition": "SNHD resource library, updated June 3, 2020", "locator": "Can the food be frozen and kept longer?", "quote": "Upon freezing, time “stops” and the shelf life of seven days resumes upon thawing."},
    ],
    "F127": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.7(B)(2)", "quote": "The day or date marked by the food establishment must not exceed a manufacturer’s use-by date if the manufacturer determined the use-by date based on food safety."},
        {"url": "https://www.southernnevadahealthdistrict.org/permits-and-regulations/2023-food-regulations/food-establishment-resource-library/frequently-asked-questions-ferl/date-labeling-of-time-temperature-control-for-safety-tcs-food/", "edition": "SNHD resource library, updated June 3, 2020", "locator": "How long can I keep TCS food?", "quote": "The date a product is opened or prepared counts as day one and it can be kept for an additional six days."},
    ],
    "F128": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.8(A)(2)", "quote": "must be discarded if it:"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.8(A)(2)", "quote": "Is in a container or package that does not bear a date or day"},
    ],
    "F130": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 12 Refrigerated Storage", "quote": "Unwashed fruits and vegetables Raw fish, seafood, whole muscle meat, and eggs"},
    ],
    "F132": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-302.1(A)(1)(d)", "quote": "Except that frozen, commercially processed, and packaged raw animal food may be stored or displayed with or above frozen, commercially processed, and packaged, ready-to-eat food."},
    ],
    "F138": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-402.1(A)(1)", "quote": "Frozen and stored at a temperature of -4 °F (-20 °C) or below for a minimum of 168 hours (7 days) in a freezer"},
    ],
    "F148": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-303.2(B) and (C)", "quote": "unpackaged food must not be stored in direct contact with undrained ice."},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-303.2(B) and (C)", "quote": "Whole, raw fruits, herbs or vegetables; cut, raw vegetables such as celery or carrot sticks or cut potatoes; and tofu may be immersed in ice or water."},
    ],
    "F150": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.2(C)", "quote": "Raw animal foods cooked in a microwave oven must be:"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.2(C)", "quote": "Heated to a temperature of at least 165 °F (74 °C) in all parts of the food"},
    ],
    "F151": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.2(D)", "quote": "Allowed to stand covered for two minutes after cooking to obtain temperature equilibrium."},
    ],
    "F152": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.3(B)(1)", "quote": "Completely submerged under running water:"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.3(B)(1)", "quote": "At a water temperature of 70 °F (21 °C) or below"},
    ],
    "F153": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(A)(1)", "quote": "145 °F (63 °C) or above for 15 seconds for:"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(A)(1)", "quote": "fish and intact meat including game animals commercially raised for food"},
    ],
    "F154": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(A)(2)", "quote": "155 °F (68 °C) for 17 seconds or the temperature specified in the following chart"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(A)(2)", "quote": "the following if they are comminuted: fish, meat"},
    ],
    "F156": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.4(B)", "quote": "TCS food must be cooled within four hours to 41 °F (5 °C) or below if prepared from ingredients at ambient temperature, such as reconstituted foods and canned tuna."},
    ],
    "F157": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.5(B)(2)", "quote": "Loosely covered or uncovered if protected from overhead contamination"},
    ],
    "F158": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.9(B)(3)", "quote": "The food must be marked or otherwise identified to indicate the time that is four (4) hours past the point in time when the food is removed from temperature control"},
    ],
    "F160": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.9(B)(1)", "quote": "the food must have an initial temperature of 41 °F (5 °C) or less when removed from cold holding temperature control"},
    ],
    "F161": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-501.6(A)(1)", "quote": "except roasts cooked to a temperature and for a time specified in ¶ 3-401.1(B) or reheated as specified in ¶ 3-403.1(E) may be held at a temperature of 130 °F (54 °C) or above"},
    ],
    "F162": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking", "quote": "Use proper equipment to cook and reheat foods. Do not cook foods in equipment that is intended only for hot holding."},
    ],
    "F165": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 9 Steps for Proper Calibration, steps 1 and 2", "quote": "Completely fill a container with ice."},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 9 Steps for Proper Calibration, steps 1 and 2", "quote": "Add clean water (ice should not float)."},
    ],
    "F171": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(A)(2)", "quote": "155 °F (68 °C) for 17 seconds or the temperature specified in the following chart"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(A)(2)", "quote": "the following if they are comminuted: fish, meat"},
    ],
    "F172": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(D)(2)", "quote": "soft-cooked eggs, or rare meat other than whole-muscle, intact beef steaks"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(D)(2)", "quote": "The food, if offered for sale or service by consumer selection from a children’s menu, does not contain comminuted meat"},
    ],
    "F187": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 8 Cooking chart", "quote": "BETWEEN 41°F and 135°F"},
    ],
    "F188": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-402.3", "quote": "Cooked and refrigerated food that is prepared for immediate service in response to an individual consumer order, such as a roast beef sandwich au jus, may be served at any temperature."},
    ],
    "F191": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(A)(3)", "quote": "165 °F (75 °C) or above for <1 second (instantaneous) for poultry"},
    ],
    "F200": [
        {"url": "https://www.southernnevadahealthdistrict.org/permits-and-regulations/2023-food-regulations/food-establishment-resource-library/frequently-asked-questions-ferl/cleaning-and-sanitizing/", "edition": "SNHD resource library, updated June 28, 2019", "locator": "What are the approved sanitizer solutions?", "quote": "Concentration: 50 to 100 ppm, with a test strip."},
    ],
    "F201": [
        {"url": "https://www.southernnevadahealthdistrict.org/permits-and-regulations/2023-food-regulations/food-establishment-resource-library/frequently-asked-questions-ferl/cleaning-and-sanitizing/", "edition": "SNHD resource library, updated June 28, 2019", "locator": "What are the approved sanitizer solutions?", "quote": "This sanitizer requires at least a 10-second soaking time to be effective on food-contact surfaces."},
    ],
    "F202": [
        {"url": "https://www.southernnevadahealthdistrict.org/permits-and-regulations/2023-food-regulations/food-establishment-resource-library/frequently-asked-questions-ferl/cleaning-and-sanitizing/", "edition": "SNHD resource library, updated June 28, 2019", "locator": "What are the approved sanitizer solutions?", "quote": "Do not use splash less, scented, non-chlorine or color safe bleach."},
    ],
    "F203": [
        {"url": "https://www.southernnevadahealthdistrict.org/permits-and-regulations/2023-food-regulations/food-establishment-resource-library/frequently-asked-questions-ferl/cleaning-and-sanitizing/", "edition": "SNHD resource library, updated June 28, 2019", "locator": "What are the approved sanitizer solutions?", "quote": "Concentration: 200 ppm or per manufacturer’s instruction, with a test strip."},
    ],
    "F209": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-304.4(A)", "quote": "Cloths in use for wiping food spills from tableware and carry-out containers that occur as food is being served must be:"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-304.4(A)", "quote": "must be: (1) Maintained dry"},
    ],
    "F211": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-903.1(B)(2)", "quote": "Clean equipment and utensils must be stored as specified under ¶ (A) of this section and must be stored:"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-903.1(B)(2)", "quote": "Covered or inverted."},
    ],
    "F213": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-304.2(A)", "quote": "in the food with their handles above the top of the food and the container"},
    ],
    "F214": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-602.1(E)(2)", "quote": "At least every 24 hours for iced tea dispensers and consumer self-service utensils such as tongs, scoops, or ladles"},
    ],
    "F226": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 11 Pest Control", "quote": "Do not use pesticides labeled as “household use only.”"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 11 Pest Control", "quote": "Only a licensed pest control operator can apply restricted-use pesticides."},
    ],
    "F229": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/food-handler-training/SNHD-2023_FoodHandlerTrainingBook_English.pdf", "edition": "Updated October 2023", "locator": "p. 3 About This Book", "quote": "such as loss of water, sewage backup, or pest infestation, then the food establishment should self-close and contact the Health District."},
    ],
    "F232": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-302.5(A)", "quote": "raw fruits and vegetables must be thoroughly washed in water to remove soil and other contaminants before being cut"},
    ],
    "F103": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "because the food handler consumed or prepared food implicated in the outbreak"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "Has been exposed to, or is the suspected source of, a confirmed disease outbreak"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "A food handler must report to the PIC the information as specified under"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "Norovirus within the past 48 hours of the last exposure"},
    ],
    "F104": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "because the food handler consumed or prepared food implicated in the outbreak"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "Has been exposed to, or is the suspected source of, a confirmed disease outbreak"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "A food handler must report to the PIC the information as specified under"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "Hepatitis A virus within the past 30 calendar days of the last exposure"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "Shiga toxin-producing Escherichia coli or Shigella spp. within the past three calendar days of the last exposure"},
    ],
    "F105": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "because the food handler consumed or prepared food implicated in the outbreak"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "Has been exposed to, or is the suspected source of, a confirmed disease outbreak"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "A food handler must report to the PIC the information as specified under"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "Shiga toxin-producing Escherichia coli or Shigella spp. within the past three calendar days of the last exposure"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "Norovirus within the past 48 hours of the last exposure"},
    ],
    "F193": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(B)(1)", "quote": "Whole meat roasts including beef, corned beef, lamb, pork, and cured pork roasts such as ham must be cooked:"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(B)(1)", "quote": "130 (54.4) 131 (55.0) 133 (56.1) 135 (57.2) 136 (57.8) 138 (58.9) 140 (60.0) 142 (61.1) 144 (62.2) 145 (62.8)"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "3-401.1(B)(1)", "quote": "Time in Minutes 112 89 56 36 28 18 12 8 5 4"},
    ],
    "F230": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-501.11 and 4-702(A)", "quote": "If immersion in hot water is used for sanitizing in a manual operation, the temperature of the water must be maintained at 171 °F (77 °C) or above."},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-501.11 and 4-702(A)", "quote": "Hot water manual operations by immersion for at least 30 seconds"},
    ],
    "F231": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-702(A)", "quote": "Hot water manual operations by immersion for at least 30 seconds"},
    ],
    "F233": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-702(C)", "quote": "a contact time of at least ten (10) seconds for a chlorine solution"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-702(C)", "quote": "A contact time of at least seven seconds for a chlorine solution of 50 mg/L"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-702(C)", "quote": "A contact time of at least 30 seconds for other chemical sanitizing solutions"},
    ],
    "F234": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-602.2(B)", "quote": "The cavities and door seals of microwave ovens must be cleaned at least every 24 hours"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-602.2(B)", "quote": "At least every 24 hours for iced tea dispensers and consumer self-service utensils such as tongs, scoops, or ladles"},
    ],
    "F236": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-802(D)", "quote": "Wet wiping cloths must be laundered daily."},
    ],
    "F237": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-903.1(A)(3)", "quote": "cleaned and sanitized equipment and utensils, laundered linens, and single-service and single-use articles must be stored:"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-903.1(A)(3)", "quote": "At least 6 inches (15 cm) above the floor."},
    ],
    "F107": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "because the food handler consumed or prepared food implicated in the outbreak"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "Has been exposed to, or is the suspected source of, a confirmed disease outbreak"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "A food handler must report to the PIC the information as specified under"},
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "2-201.1(A)(4) and (E)", "quote": "Typhoid fever within the past 14 calendar days of the last exposure"},
    ],
    "F246": [
        {"url": "https://media.southernnevadahealthdistrict.org/download/ferl/2023/SNHD-2023-Food-Regulations.pdf", "edition": "2023 Food Regulations, version April 28, 2023", "locator": "4-901.1(B)", "quote": "May not be cloth dried except that utensils that have been air-dried may be polished with cloths that are maintained clean and dry."},
    ],
}
