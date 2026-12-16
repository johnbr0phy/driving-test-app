"""First-time Southern Nevada Health District Food Handler Safety Training Card.

All page references point to the English SNHD Food Handler Training Book.
"""

FACTS = [
    # Handwashing and hand injuries
    ("F001", "HYG", "number", "SNHD specifies water at least 100°F to wet the hands for handwashing.", "SNHD p. 4 Proper Handwashing Technique, step 1"),
    ("F002", "HYG", "number", "SNHD assigns 10 to 15 seconds to vigorous rubbing during handwashing.", "SNHD p. 4 Proper Handwashing Technique, step 3"),
    ("F003", "HYG", "sequence", "SNHD directs workers to dry their hands and then use a paper towel to turn off a manual faucet.", "SNHD p. 4 Proper Handwashing Technique, steps 5 and 6"),
    ("F004", "HYG", "sequence", "For a hand cut that permits handwashing, SNHD directs workers to wash, apply a clean bandage and put on gloves.", "SNHD p. 4 Proper Handwashing Technique, cut on hand"),

    # Ready-to-eat foods and personal hygiene
    ("F006", "HYG", "condition", "SNHD treats ice for drinks as ready-to-eat food, so even freshly washed bare hands may not touch it.", "SNHD p. 4 No Bare Hand Contact with Ready-to-Eat Foods"),
    ("F007", "HYG", "rule", "SNHD accepts deli paper or wax paper as a barrier when handling ready-to-eat food.", "SNHD p. 4 No Bare Hand Contact with Ready-to-Eat Foods, physical barriers"),
    ("F008", "HYG", "condition", "SNHD allows a plain band ring but bars wrist jewelry and ornate or jeweled rings.", "SNHD p. 5 Uniforms, jewelry rows"),

    # Reporting illness and returning to work
    ("F010", "HYG", "condition", "SNHD lists a sore throat accompanied by fever among the symptoms workers must report to their employer.", "SNHD p. 5 Employee Health Policy, symptom chart"),
    ("F011", "HYG", "condition", "SNHD requires workers to report a diagnosis of hepatitis A, norovirus, Salmonella, typhoid fever, Shigella or Shiga toxin-producing E. coli to their employer.", "SNHD p. 5 Employee Health Policy, diagnosis list"),
    ("F012", "HYG", "number", "After vomiting or diarrhea, SNHD requires workers to be symptom-free for 24 hours without using medicine before returning to work.", "SNHD p. 5 Employee Health Policy, return to work"),
    ("F013", "HYG", "condition", "SNHD includes infected cuts or wounds on the arms as well as the hands in the symptoms to report to an employer.", "SNHD p. 5 Employee Health Policy, infected cuts or wounds"),

    # Delivery temperatures and acceptance
    ("F014", "REC", "condition", "SNHD makes a receiving exception for eggs and live shellstock at 45°F.", "SNHD p. 6 Approved Sources, Temperatures for Receiving TCS Food"),
    ("F015", "REC", "number", "SNHD's receiving chart places the cutoff for chilled meat deliveries at 41°F.", "SNHD p. 6 Approved Sources, Temperatures for Receiving TCS Food and p. 14 TCS glossary"),
    ("F016", "REC", "number", "SNHD's receiving chart uses 135°F as the cutoff for hot TCS deliveries.", "SNHD p. 6 Approved Sources, Temperatures for Receiving TCS Food"),
    ("F017", "REC", "sign", "SNHD lists ice crystals or liquid inside a frozen food package as grounds to reject the delivery.", "SNHD p. 6 Approved Sources, Frozen Foods"),

    # Source checks and records
    ("F019", "REC", "definition", "SNHD defines shellstock as raw mollusks still in their shells, such as clams, oysters and mussels.", "SNHD p. 14 Glossary, Shellstock"),
    ("F020", "REC", "number", "SNHD requires shellfish tags to stay on file for 90 days.", "SNHD p. 6 Approved Sources, Shellstock Tags"),
    ("F021", "REC", "condition", "For fish subject to parasite controls and served raw or undercooked, SNHD requires supplier documents explaining how the fish was frozen or raised.", "SNHD p. 6 Approved Sources, Parasite Destruction for Some Fish"),

    # Refrigerated storage
    ("F023", "REC", "rule", "SNHD places a refrigerator's thermometer in the warmest part of the unit.", "SNHD p. 12 Refrigerated Storage, thermometer callout"),
    ("F024", "REC", "number", "SNHD specifies at least six inches between the floor and stored food in a refrigerator.", "SNHD p. 12 Refrigerated Storage, floor clearance"),
    ("F025", "REC", "number", "SNHD requires refrigerated TCS food made on site to be dated and used within seven days.", "SNHD p. 12 Refrigerated Storage, TCS dating callout"),
    ("F027", "REC", "sequence", "SNHD places cleaned, prepared produce below cooked and ready-to-eat foods and above unwashed produce in its refrigerator chart.", "SNHD p. 12 Refrigerated Storage, top three levels"),
    ("F028", "REC", "sequence", "SNHD groups raw fish, seafood, whole muscle meat and eggs on the same refrigerator level above raw ground meats.", "SNHD p. 12 Refrigerated Storage, raw foods levels"),
    ("F029", "REC", "condition", "SNHD places raw stuffed foods with raw poultry on the lowest refrigerator shelf.", "SNHD p. 12 Refrigerated Storage, bottom level"),

    # Holding food and using time controls
    ("F030", "TMP", "condition", "SNHD includes cut lettuce among foods that require time and temperature control for safety (TCS).", "SNHD p. 14 Glossary, Time and Temperature Control for Safety"),
    ("F031", "TMP", "number", "SNHD sets 41°F as the upper limit when using temperature to hold TCS food cold.", "SNHD pp. 7-8 Holding Temperatures and Cooking chart, Cold holding"),
    ("F032", "TMP", "number", "SNHD sets 135°F as the lower limit when using temperature to hold TCS food hot.", "SNHD pp. 7-8 Holding Temperatures and Cooking chart, Hot holding"),
    ("F033", "TMP", "number", "Under the time control described by SNHD, food held at room temperature must be sold, served or discarded by the four-hour limit.", "SNHD p. 7 Holding Temperatures and p. 14 Glossary, Time as a Public Health Control"),

    # Thawing
    ("F034", "TMP", "condition", "SNHD allows microwave thawing when the food is cooked completely in the microwave or moved immediately to conventional cooking.", "SNHD p. 7 Proper Thawing, In Microwave"),
    ("F035", "TMP", "rule", "SNHD's running-water thawing method requires full immersion in cold water flowing fast enough to float off loose particles, with food kept at or below 41°F.", "SNHD p. 7 Proper Thawing, Fully Submerged Under Cold Running Water"),
    ("F036", "TMP", "condition", "SNHD allows small frozen items to go straight into cooking with thawing as part of that process.", "SNHD p. 7 Proper Thawing, As Part of Cooking"),

    # Cooking and reheating
    ("F037", "TMP", "number", "SNHD lists 165°F for fully cooking poultry and stuffed foods.", "SNHD p. 8 Cooking chart, 165°F row"),
    ("F038", "TMP", "number", "SNHD lists 155°F for fully cooking ground, tenderized or injected meats such as beef.", "SNHD p. 8 Cooking chart, 155°F row"),
    ("F039", "TMP", "number", "SNHD lists 145°F for fully cooking fish, seafood and intact whole muscle meat such as unstuffed beef steaks.", "SNHD p. 8 Cooking chart, 145°F row and roast footnote"),
    ("F040", "TMP", "condition", "SNHD lists 145°F for cooking raw shell eggs for immediate service and 155°F for eggs destined for hot holding.", "SNHD p. 8 Cooking chart, raw shell eggs in 145°F and 155°F rows"),
    ("F041", "TMP", "number", "SNHD lists 135°F for cooking fruit, vegetables and grains for hot holding.", "SNHD p. 8 Cooking chart, 135°F row"),
    ("F042", "TMP", "condition", "SNHD's chart gives two hours to reheat TCS food for hot holding, to 165°F for food made in house or 135°F for manufactured food.", "SNHD p. 8 Cooking chart, reheat entries at 165°F and 135°F"),
    ("F043", "TMP", "condition", "SNHD allows a whole muscle roast to cook at 130°F for 112 minutes as one option under the roast exception.", "SNHD p. 8 Cooking chart, roast footnote"),
    ("F044", "TMP", "condition", "SNHD requires both a customer request and a menu advisory before serving raw TCS foods undercooked.", "SNHD p. 8 Cooking, consumer advisory box and p. 13 Glossary, Consumer Advisory"),

    # Cooling
    ("F045", "TMP", "number", "SNHD requires hot TCS food to cool from 135°F to 70°F within two hours.", "SNHD p. 9 Cooling Methods, stage one and p. 13 Glossary, Cooling"),
    ("F046", "TMP", "number", "SNHD allows the next four hours to cool TCS food from 70°F to 41°F, with a six-hour total limit.", "SNHD p. 9 Cooling Methods, stage two and p. 13 Glossary, Cooling"),
    ("F047", "TMP", "rule", "SNHD recommends dividing hot food among shallow pans before refrigerating it as one way to speed cooling.", "SNHD p. 9 Cooling Methods, shallow pans"),

    # Thermometer use and calibration
    ("F048", "TMP", "rule", "SNHD directs cooks to put the calibrated and sanitized thermometer stem in the thickest part of food away from bones.", "SNHD p. 8 Cooking, thermometer placement"),
    ("F049", "TMP", "condition", "SNHD calls for thermometer calibration when the thermometer is new, regularly thereafter and whenever it is dropped.", "SNHD p. 9 Thermometer Calibration, frequency"),
    ("F050", "TMP", "sequence", "For ice-water calibration, SNHD specifies stirring and waiting 30 seconds before adjusting the stem thermometer to 32°F.", "SNHD p. 9 Steps for Proper Calibration of Stem Thermometer, steps 4 and 5"),
    ("F051", "TMP", "number", "SNHD's ice-water calibration diagram shows at least two inches of thermometer stem immersed.", "SNHD p. 9 Thermometer Calibration, ice-water diagram"),

    # Cross-contamination and utensils
    ("F053", "SAN", "rule", "SNHD prohibits storing anything in ice intended for consumption.", "SNHD p. 10 Cross Contamination, ice storage"),
    ("F054", "SAN", "number", "For utensil storage in standing water, SNHD specifies 41°F or below or 135°F or above.", "SNHD p. 11 Other Sources of Contamination, Utensil Storage"),
    ("F055", "SAN", "rule", "SNHD directs workers to store utensils with handles pointing in the same direction.", "SNHD p. 11 Other Sources of Contamination, Utensil Storage"),
    ("F056", "SAN", "condition", "SNHD lists running water as an alternative to temperature-controlled standing water for utensil storage.", "SNHD p. 11 Other Sources of Contamination, Utensil Storage"),

    # Cleaning and sanitizing
    ("F057", "SAN", "number", "SNHD calls for cleaning and sanitizing equipment in continuous use at least every four hours and sooner if needed.", "SNHD p. 10 Cleaning & Sanitizing, in-use equipment"),
    ("F058", "SAN", "rule", "SNHD lists chlorine and quaternary ammonia as approved types of sanitizer for food-service buckets.", "SNHD p. 10 Cleaning & Sanitizing, Sanitizer Buckets"),
    ("F060", "SAN", "condition", "SNHD calls for keeping a wiping cloth in a sanitizer bucket during food preparation or service.", "SNHD p. 10 Cleaning & Sanitizing, Sanitizer Buckets"),
    ("F061", "SAN", "sequence", "SNHD's manual warewashing sequence is scrape, wash, rinse, sanitize and air dry.", "SNHD p. 10 Cleaning & Sanitizing, Three-Compartment Sink"),
    ("F062", "SAN", "number", "SNHD specifies soapy water at least 110°F for the wash step in a three-compartment sink.", "SNHD p. 10 Cleaning & Sanitizing, Three-Compartment Sink diagram"),
    ("F063", "SAN", "number", "SNHD requires food-contact surfaces to reach at least 160°F in a high-temperature dish machine.", "SNHD p. 10 Cleaning & Sanitizing, Dish Machines"),
    ("F064", "SAN", "rule", "SNHD lists a min-max thermometer or temperature-sensitive tape to check a high-temperature dish machine.", "SNHD p. 10 Cleaning & Sanitizing, Dish Machines"),

    # Other sources of contamination
    ("F065", "SAN", "sequence", "SNHD directs workers to remove the outer leaves of lettuce and spinach, pull the leaves completely apart and rinse thoroughly under running water.", "SNHD p. 11 Other Sources of Contamination, Washing Produce"),
    ("F066", "SAN", "sign", "SNHD identifies small black specks on walls and floors as a possible sign of cockroach droppings.", "SNHD p. 11 Pest Control, signs of infestation"),
    ("F067", "SAN", "number", "Under SNHD guidance, finding a single rodent in a facility triggers immediate pest control consultation.", "SNHD p. 11 Pest Control, single rodent"),
    ("F068", "SAN", "condition", "SNHD extends the ban on eating, drinking and smoking to areas used for washing equipment and utensils.", "SNHD p. 11 Smoking/Eating in Kitchen"),
]

TOPICS = {
    **dict.fromkeys(("F001", "F002", "F003", "F004"), "Handwashing and hand injuries"),
    **dict.fromkeys(("F006", "F007", "F008"), "Ready-to-eat foods and personal hygiene"),
    **dict.fromkeys(("F010", "F011", "F012", "F013"), "Reporting illness and returning to work"),
    **dict.fromkeys(("F014", "F015", "F016", "F017"), "Delivery temperatures and acceptance"),
    **dict.fromkeys(("F019", "F020", "F021"), "Source checks and records"),
    **dict.fromkeys(("F023", "F024", "F025", "F027", "F028", "F029"), "Refrigerated storage"),
    **dict.fromkeys(("F030", "F031", "F032", "F033"), "Holding food and using time controls"),
    **dict.fromkeys(("F034", "F035", "F036"), "Thawing"),
    **dict.fromkeys(("F037", "F038", "F039", "F040", "F041", "F042", "F043", "F044"), "Cooking and reheating"),
    **dict.fromkeys(("F045", "F046", "F047"), "Cooling"),
    **dict.fromkeys(("F048", "F049", "F050", "F051"), "Thermometer use and calibration"),
    **dict.fromkeys(("F053", "F054", "F055", "F056"), "Cross-contamination and utensils"),
    **dict.fromkeys(("F057", "F058", "F060", "F061", "F062", "F063", "F064"), "Cleaning and sanitizing"),
    **dict.fromkeys(("F065", "F066", "F067", "F068"), "Other sources of contamination"),
}
