"""Approved suppliers, receiving checks and the SNHD refrigerator chart."""

Q = [
    (
        "Which delivery does SNHD explicitly include in the 45°F seafood exception on its receiving chart?",
        "Live mussels in shells",
        ["Chilled cod fillets", "Chilled shrimp in shells", "Cooked crab meat"],
        "SNHD makes an exception for live shellstock and eggs. Live mussels in their shells qualify, while shucked clams do not.",
        "F014 SNHD p. 6 Temperatures for Receiving TCS Food and p. 14 Glossary, Shellstock",
    ),
    (
        "How long does SNHD require a restaurant to keep shellfish tags on file?",
        "90 days",
        ["30 days", "60 days", "120 days"],
        "Keep shellfish tags on file for 90 days so the source records remain available.",
        "F020 SNHD p. 6 Approved Sources, Shellstock Tags",
    ),
    (
        "Refrigerator readings range from 35°F to 40°F. Where should the thermometer go under SNHD guidance?",
        "Front corner at 40°F",
        ["Center shelf at 37°F", "Rear corner at 35°F", "Upper shelf at 38°F"],
        "Place the thermometer in the warmest part of the refrigerator. Here the front corner has the highest reading at 40°F.",
        "F023 SNHD p. 12 Refrigerated Storage, thermometer callout",
    ),
    (
        "What goes one shelf below raw fish in SNHD's refrigerator layout?",
        "Raw ground beef",
        ["Raw shell eggs", "Raw chicken legs", "Unwashed lettuce"],
        "Raw ground meat goes directly below the level for raw fish, whole cuts of meat and eggs. Poultry goes farther down.",
        "F028 SNHD p. 12 Refrigerated Storage, raw food levels",
    ),
    (
        "What temperature marks SNHD's receiving cutoff for a chilled shipment of beef steaks?",
        "41°F",
        ["32°F", "45°F", "40°F"],
        "SNHD marks the cold receiving line at 41°F. The 45°F exception covers eggs and live shellstock.",
        "F015 SNHD p. 6 Temperatures for Receiving TCS Food and p. 14 Glossary, TCS",
    ),

    (
        "Hot chicken arrives at 132°F. How far below SNHD's hot delivery cutoff is that?",
        "3°F",
        ["8°F", "13°F", "23°F"],
        "The hot receiving cutoff is 135°F. The delivery is 3°F below that line.",
        "F016 SNHD p. 6 Approved Sources, Temperatures for Receiving TCS Food",
    ),
    (
        "A restaurant orders fish subject to parasite controls for raw service. What must the supplier document?",
        "How the fish was frozen or raised",
        ["Where the fish was packed and shipped", "How it was chilled during delivery", "When it was cleaned and portioned"],
        "For fish subject to these controls and served raw or undercooked, the supplier must document how the fish was frozen or raised. A transport temperature log alone does not cover that.",
        "F021 SNHD p. 6 Approved Sources, Parasite Destruction for Some Fish",
    ),
    (
        "What minimum floor clearance does SNHD specify for food in a walk-in refrigerator?",
        "At least 6 inches",
        ["At least 4 inches", "At least 8 inches", "At least 12 inches"],
        "The minimum clearance is six inches, measured from the floor to the stored food.",
        "F024 SNHD p. 12 Refrigerated Storage, floor clearance",
    ),
    (
        "SNHD places cooked dishes on the top shelf. Which food belongs on the shelf immediately below?",
        "Cleaned, prepared produce",
        ["Unwashed, whole produce", "Whole cuts of raw beef", "Raw ground meat"],
        "The chart places cleaned, prepared produce just below cooked and ready-to-eat foods. Unwashed produce goes on the next level down.",
        "F027 SNHD p. 12 Refrigerated Storage, top three levels",
    ),
    (
        "An employee checks frozen deliveries. Which finding calls for rejection under SNHD rules?",
        "Ice crystals inside the bag",
        ["Frost on the freezer shelf", "Air pockets inside the bag", "Loose frozen pieces in the bag"],
        "SNHD lists ice crystals inside a frozen package as a reason to reject it, even if the seal is intact.",
        "F017 SNHD p. 6 Approved Sources, Frozen Foods",
    ),

    (
        "How far above the 41°F cutoff is SNHD's stated receiving exception for live shellstock?",
        "4°F",
        ["2°F", "5°F", "9°F"],
        "SNHD specifically allows live shellstock to arrive at 45°F. That is 4°F above 41°F.",
        "F014 SNHD p. 6 Approved Sources, Temperatures for Receiving TCS Food",
    ),
    (
        "Which pair of raw seafood items counts as shellstock under SNHD's definition?",
        "In-shell clams and oysters",
        ["Shell-on shrimp and crabs", "Whole lobsters and crawfish", "Shucked mussels and scallops"],
        "Shellstock means raw mollusks still in their shells. Shrimp, crabs and lobsters are crustaceans, and shucked meat has been removed from the shell.",
        "F019 SNHD p. 14 Glossary, Shellstock",
    ),
    (
        "A deli dates its homemade chicken salad for 10 refrigerated days. What maximum period does SNHD allow?",
        "7 days",
        ["3 days", "5 days", "10 days"],
        "Date refrigerated food made in the facility that needs time and temperature control for safety (TCS). Use it within seven days.",
        "F025 SNHD p. 12 Refrigerated Storage, TCS dating callout",
    ),
    (
        "A cook stuffs raw pork chops. Which foods share their shelf in SNHD's refrigerator layout?",
        "Raw chicken and turkey",
        ["Whole beef and lamb cuts", "Raw fish and shell eggs", "Ground pork and beef"],
        "The chart puts stuffed foods on the bottom level with raw poultry. Stuffing changes the placement for a pork chop.",
        "F029 SNHD p. 12 Refrigerated Storage, bottom level",
    ),
    (
        "Chilled meat cases arrive at 38°F to 44°F. Which pair meets SNHD's rule for both cases?",
        "38°F and 40°F",
        ["39°F and 42°F", "43°F and 40°F", "42°F and 44°F"],
        "Check each case against the 41°F cold receiving line. Both 38°F and 40°F fall below it.",
        "F015 SNHD p. 6 Temperatures for Receiving TCS Food and p. 14 Glossary, TCS",
    ),

    (
        "What cutoff does SNHD use when a caterer receives hot TCS food from a supplier?",
        "135°F",
        ["130°F", "140°F", "165°F"],
        "SNHD calls for hot deliveries above the 135°F line. A cooking temperature such as 165°F serves a different purpose.",
        "F016 SNHD p. 6 Temperatures for Receiving TCS Food and p. 8 Cooking chart",
    ),
    (
        "A restaurant buys fish already treated for parasites for raw service. Whose documents does SNHD require?",
        "Fish supplier",
        ["Fish buyer", "Receiving clerk", "Executive chef"],
        "For fish covered by this requirement, obtain the documents from the supplier. They explain the freezing or raising of the fish.",
        "F021 SNHD p. 6 Approved Sources, Parasite Destruction for Some Fish",
    ),
    (
        "A cooler rack holds food 4 inches above the floor. How much more clearance does SNHD require?",
        "2 inches",
        ["1 inch", "4 inches", "6 inches"],
        "The clearance must be at least 6 inches. The gap needs to increase by 6 minus 4, or 2 inches.",
        "F024 SNHD p. 12 Refrigerated Storage, floor clearance",
    ),
    (
        "Which item shares a refrigerator level with raw shell eggs in SNHD's layout?",
        "Raw whole beef cuts",
        ["Raw ground lamb", "Unwashed vegetables", "Raw turkey breasts"],
        "SNHD shows eggs on the level for raw fish, seafood and whole muscle meat. Ground meats belong one level lower.",
        "F028 SNHD p. 12 Refrigerated Storage, raw foods levels",
    ),
    (
        "Carrots start on the unwashed produce shelf. Where do they move after washing and preparation on SNHD's chart?",
        "Up one level",
        ["Down one level", "Up two levels", "Down two levels"],
        "Cooked and ready-to-eat foods come first, followed by cleaned produce and then unwashed produce.",
        "F027 SNHD p. 12 Refrigerated Storage, top three levels",
    ),
]

CHECKS = [(135 - 132, 3), (45 - 41, 4), (6 - 4, 2)]
