"""Preventing contamination, washing, sanitizing and storing utensils."""

Q = [
    (
        "A bar chills sealed cans in ice. Under SNHD rules, which ice can go into drinks?",
        "Fresh ice from a separate bin",
        ["Ice beneath rinsed cans", "Ice left after removing the cans", "Ice on top of wrapped cans"],
        "SNHD bars storage of any item in ice that customers will consume. A sealed can still counts as a stored item.",
        "F053 SNHD p. 10 Cross Contamination, ice storage",
    ),
    (
        "A slicer cuts cooked turkey continuously at room temperature. What's SNHD's longest interval between cleaning and sanitizing cycles?",
        "4 hours",
        ["2 hours", "6 hours", "8 hours"],
        "Clean and sanitize equipment in continuous use at least every four hours. Clean sooner if necessary.",
        "F057 SNHD p. 10 Cleaning & Sanitizing, in-use equipment",
    ),
    (
        "What follows sanitizing in SNHD's three-compartment sink procedure for dishes?",
        "Air drying",
        ["Hot water rinse", "Towel drying", "Cold water rinse"],
        "Air drying is the final step. The clean water rinse comes between washing and sanitizing.",
        "F061 SNHD p. 10 Three-Compartment Sink, steps 3 to 5",
    ),
    (
        "Small black specks appear on kitchen walls and floors. Which pest does SNHD associate with this sign?",
        "Cockroaches",
        ["House mice", "Fruit flies", "Pavement ants"],
        "Small black specks on walls or floors can indicate cockroach droppings. This is a sign to look for during pest checks.",
        "F066 SNHD p. 11 Pest Control, signs of infestation",
    ),
    (
        "Which two readings both meet SNHD's limits for storing utensils in standing water?",
        "40°F and 136°F",
        ["44°F and 136°F", "40°F and 132°F", "44°F and 132°F"],
        "Standing water must be at or below 41°F or at or above 135°F. Both 40°F and 136°F meet those limits.",
        "F054 SNHD p. 11 Other Sources of Contamination, Utensil Storage",
    ),

    (
        "Where does SNHD direct a cook to keep a wiping cloth between uses during prep?",
        "In a sanitizer bucket",
        ["In a rinse water tub", "On a draining rack", "In a soap solution"],
        "Keep the wiping cloth in a bucket of sanitizer during food preparation and service.",
        "F060 SNHD p. 10 Cleaning & Sanitizing, Sanitizer Buckets",
    ),
    (
        "In a high-temperature dish machine, which reading must reach 160°F under SNHD rules?",
        "Plate's food-contact surface",
        ["Wash tank water temperature", "Air inside the machine", "Water at the rinse inlet"],
        "The 160°F minimum applies to the surface that touches food. The water and air readings measure other parts of the machine.",
        "F063 SNHD p. 10 Cleaning & Sanitizing, Dish Machines",
    ),
    (
        "What should a cook do next after removing the outer lettuce leaves under SNHD guidance?",
        "Separate all the leaves",
        ["Cut the head into quarters", "Slice it into thin strips", "Loosen the remaining leaves"],
        "Pull the lettuce apart completely so you can rinse the inner leaves under running water. Dirt and pests may be hidden there.",
        "F065 SNHD p. 11 Other Sources of Contamination, Washing Produce",
    ),
    (
        "How should a worker arrange utensil handles in a storage tray under SNHD guidance?",
        "Pointing the same way",
        ["Alternating end to end", "Facing both outer edges", "Pointing toward the center"],
        "Arrange the utensils so the handles all point in one direction.",
        "F055 SNHD p. 11 Other Sources of Contamination, Utensil Storage",
    ),
    (
        "A worker has scraped the pots. What minimum temperature does SNHD require for the soapy wash water?",
        "110°F",
        ["100°F", "120°F", "160°F"],
        "The wash compartment needs hot soapy water at least 110°F. The 160°F figure applies to food-contact surfaces in high-temperature machines.",
        "F062 SNHD p. 10 Cleaning & Sanitizing, Three-Compartment Sink and Dish Machines",
    ),

    (
        "Under SNHD rules, how many rodents inside a facility trigger immediate pest control consultation?",
        "One",
        ["Two", "Three", "Five"],
        "Finding even one rodent inside the facility calls for an immediate pest control consultation.",
        "F067 SNHD p. 11 Pest Control, single rodent",
    ),
    (
        "A scoop rests in water between servings. What alternative to temperature-controlled standing water does SNHD list?",
        "Running water",
        ["Filtered water", "Boiled and cooled water", "Freshly drawn water"],
        "A scoop can be kept under running water. For standing water, the hot or cold temperature limits apply.",
        "F056 SNHD p. 11 Other Sources of Contamination, Utensil Storage",
    ),
    (
        "Which two products does SNHD list as separate sanitizer choices for wiping cloth buckets?",
        "Chlorine or quaternary ammonia",
        ["Chlorine or dish detergent", "Degreaser or quaternary ammonia", "Degreaser or dish detergent"],
        "Chlorine and quaternary ammonia are two separate sanitizer choices. Follow the manufacturer's instructions for concentration and contact time.",
        "F058 SNHD p. 10 Cleaning & Sanitizing, Sanitizer Buckets",
    ),
    (
        "A worker just washed a pan with soap. Which step comes next in SNHD's sink sequence?",
        "Rinse with clean water",
        ["Dip in sanitizing solution", "Let the pan air dry", "Scrape away food scraps"],
        "After the wash, rinse with clean water. Sanitizing and air drying follow the rinse.",
        "F061 SNHD p. 10 Cleaning & Sanitizing, Three-Compartment Sink",
    ),
    (
        "A worker checks plate temperatures in a high-temperature dish machine. Which thermometer does SNHD list?",
        "Min-max thermometer",
        ["Infrared thermometer", "Dial meat thermometer", "Refrigerator thermometer"],
        "A min-max thermometer records temperature extremes during the cycle. SNHD also lists temperature-sensitive tape for the heat check.",
        "F064 SNHD p. 10 Cleaning & Sanitizing, Dish Machines",
    ),

    (
        "A prep line stores ladles in hot standing water. What minimum does SNHD require?",
        "135°F",
        ["110°F", "130°F", "145°F"],
        "For hot water storage, keep the water at 135°F or above. The 110°F figure is for the soapy wash compartment.",
        "F054 SNHD p. 11 Utensil Storage and p. 10 Three-Compartment Sink",
    ),
    (
        "At 7:15 a.m. a mixer starts blending egg batter continuously at room temperature. Under SNHD rules, when is routine cleaning due at the latest?",
        "11:15 a.m.",
        ["9:15 a.m.", "10:15 a.m.", "1:15 p.m."],
        "Count four hours from 7:15 a.m. The mixer is due for cleaning and sanitizing by 11:15 a.m., sooner if needed.",
        "F057 SNHD p. 10 Cleaning & Sanitizing, in-use equipment",
    ),
    (
        "A worker alternates between washing pots and serving meals. At which stations does SNHD prohibit drinking?",
        "At both stations",
        ["At the serving station alone", "At the washing station alone", "At neither station"],
        "The drinking restriction covers areas for both food service and washing equipment or utensils. It applies even when the worker is away from the stove.",
        "F068 SNHD p. 11 Smoking/Eating in Kitchen, first bullet",
    ),
    (
        "Plate surfaces reach 156°F in a high-temperature machine. How far short of SNHD's minimum is that?",
        "4°F",
        ["2°F", "9°F", "14°F"],
        "The food-contact surface must reach 160°F. A reading of 156°F falls short by 4°F.",
        "F063 SNHD p. 10 Cleaning & Sanitizing, Dish Machines",
    ),
    (
        "Before rinsing a bunch of spinach, which leaves does SNHD tell workers to remove?",
        "Outer leaves",
        ["Largest leaves", "Inner leaves", "Smallest leaves"],
        "Remove the outer leaves and separate the remaining spinach completely. Rinse thoroughly under running water.",
        "F065 SNHD p. 11 Other Sources of Contamination, Washing Produce",
    ),
]

CHECKS = [(7.25 + 4, 11.25), (160 - 156, 4)]
