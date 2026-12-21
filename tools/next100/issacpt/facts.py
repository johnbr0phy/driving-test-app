"""Fact sheet for the ISSA Certified Personal Trainer final exam (issacpt).

Domains from the ISSA blog (How to study for a personal trainer test, 2024-12-04). ISSA's textbook is
paid, so facts come from free primary texts named in sources.md: OpenStax Anatomy and Physiology,
the Physical Activity Guidelines for Americans (2018), the ACSM resistance training position stands
(2026 deck; 2009 only where the 2026 deck is silent, and then named), AHA, CDC, the IOM Dietary
Reference Intakes, and ISSA's own blog for scope of practice and behaviour change.
Source tags are the sources.md section and document.
"""

# (segment, topic, [(type, fact, source tag), ...])
GROUPS = [
    # ---- SCI: Basic and Applied Sciences ----
    ("SCI", "muscle fiber types", [
        ("rule", "Slow oxidative (SO) muscle fibers make ATP mainly by aerobic respiration and resist fatigue, so they suit long, low-force contractions.", "OpenStax A&P 10.5 SO fibers"),
        ("sign", "SO fibers look dark red because they contain large amounts of myoglobin.", "OpenStax A&P 10.5 SO fibers"),
        ("rule", "Fast glycolytic (FG) fibers make ATP mainly by anaerobic glycolysis and fatigue quickly.", "OpenStax A&P 10.5 FG fibers"),
        ("condition", "FG fibers have the largest diameter of the three fiber types and produce the most powerful contractions.", "OpenStax A&P 10.5 FG fibers"),
        None,  # F005 cut by the fact gate (r1)
        ("rule", "Fast oxidative (FO) fibers contract quickly and use mainly aerobic respiration, so they tire faster than SO fibers but slower than FG fibers.", "OpenStax A&P 10.5 FO fibers"),
        ("number", "Fast fibers break down ATP about twice as fast as slow fibers.", "OpenStax A&P 10.5 fiber speed"),
        ("rule", "Muscles that hold posture for long periods contain mostly SO fibers.", "OpenStax A&P 10.5 uses of SO fibers"),
        ("rule", "Most skeletal muscles contain all three fiber types, in different proportions.", "OpenStax A&P 10.5 mixed fiber types"),
        ("condition", "SO fibers have many mitochondria and much myoglobin; FG fibers have few of either.", "OpenStax A&P 10.5 SO fibers"),
    ]),
    ("SCI", "muscle roles and levers", [
        None,  # F011 cut by the fact gate (r1)
        ("role", "The brachialis acts as a synergist to the biceps brachii in elbow flexion.", "OpenStax A&P 11.1 synergist"),
        None,  # F013 cut by the fact gate (r1)
        ("role", "A fixator holds the bone at the prime mover's origin steady, so the prime mover can work efficiently.", "OpenStax A&P 11.1 fixator"),
        ("definition", "A muscle's origin attaches to the bone that stays fixed, and its insertion attaches to the bone that moves.", "OpenStax A&P 11.1 origin and insertion"),
        ("rule", "Pennate muscles produce more tension for their size than parallel muscles, because they pack in more fibers.", "OpenStax A&P 11.1 fascicle arrangement"),
        ("condition", "In a third-class lever the effort lies between the fulcrum and the load, as when the biceps brachii flexes the elbow.", "OpenStax A&P 11.1 lever systems"),
        ("condition", "In a second-class lever the load lies between the fulcrum and the effort, as when rising onto the balls of the feet.", "OpenStax A&P 11.1 lever systems"),
        ("condition", "In a first-class lever the fulcrum lies between the effort and the load, as when the neck muscles tilt the head back.", "OpenStax A&P 11.1 lever systems"),
    ]),
    ("SCI", "joint movements and planes", [
        ("rule", "Flexion and extension take place in the sagittal plane.", "OpenStax A&P 9.5 flexion and extension"),
        ("rule", "Abduction and adduction of the limbs take place in the coronal (frontal) plane.", "OpenStax A&P 9.5 abduction and adduction"),
        ("rule", "Lateral flexion is bending the neck or trunk to the side, in the coronal plane.", "OpenStax A&P 9.5 lateral flexion"),
        ("definition", "In anatomical position the body stands upright with the arms at the sides and the palms facing forward.", "OpenStax A&P 9.5 anatomical position"),
        ("rule", "Pronation of the forearm turns the palm from facing forward to facing backward; supination turns it back to face forward.", "OpenStax A&P 9.5 pronation and supination"),
        ("rule", "Dorsiflexion lifts the front of the foot toward the shin, and plantar flexion points the toes down, as in rising onto the toes.", "OpenStax A&P 9.5 dorsiflexion and plantar flexion"),
        ("rule", "Inversion turns the sole of the foot toward the midline, and eversion turns it away from the midline.", "OpenStax A&P 9.5 inversion and eversion"),
        ("rule", "Protraction moves the scapula forward around the chest wall, as in pushing, and retraction pulls it back toward the spine.", "OpenStax A&P 9.5 protraction and retraction"),
        None,  # F028 cut by the fact gate (r1)
    ]),
    ("SCI", "joint structure and injuries", [
        ("role", "The rotator cuff muscles are the supraspinatus, infraspinatus, teres minor and subscapularis.", "OpenStax A&P 9.6 shoulder joint"),
        None,  # F030 cut by the fact gate (r1)
        ("rule", "The anterior cruciate ligament (ACL) resists hyperextension of the knee.", "OpenStax A&P 9.6 knee joint"),
        ("rule", "The posterior cruciate ligament (PCL) stops the femur sliding forward off the tibia when the knee is flexed.", "OpenStax A&P 9.6 knee joint"),
        ("rule", "The medial meniscus is attached to the tibial collateral ligament, so the two are often injured together.", "OpenStax A&P 9.6 knee joint"),
        ("rule", "In an inversion ankle sprain, the anterior talofibular ligament is usually the first ligament injured.", "OpenStax A&P 9.6 ankle joint"),
        ("rule", "The deltoid ligament on the medial side of the ankle resists eversion of the foot.", "OpenStax A&P 9.6 ankle joint"),
        ("rule", "The pivot joint between the radius and ulna allows pronation and supination of the forearm.", "OpenStax A&P 9.6 joint types"),
        ("rule", "The rotator cuff muscles give the glenohumeral joint its main support, which its shallow socket cannot give alone.", "OpenStax A&P 9.6 shoulder joint"),
        None,  # F038 cut by the fact gate (r1)
    ]),

    # ---- ASM: Assessments ----
    ("ASM", "blood pressure", [
        None,  # F039 cut by the fact gate (r1)
        ("number", "AHA: elevated blood pressure is 120 to 129 systolic with a diastolic under 80.", "AHA Understanding Blood Pressure Readings 2025"),
        ("number", "AHA: stage 1 hypertension is 130 to 139 systolic or 80 to 89 diastolic.", "AHA Understanding Blood Pressure Readings 2025"),
        ("number", "AHA: stage 2 hypertension is 140 or higher systolic or 90 or higher diastolic.", "AHA Understanding Blood Pressure Readings 2025"),
        ("rule", "When only one blood pressure number is high, the abnormal number sets the category.", "AHA news 2023-05-02 what the numbers mean"),
        ("rule", "AHA: a reading above 180/120 with no symptoms is retaken after waiting one minute, and if still that high the person contacts their health care professional.", "AHA Understanding Blood Pressure Readings 2025"),
        None,  # F045 cut by the fact gate (r1)
        ("definition", "Systolic pressure is the arterial pressure while the heart beats, and diastolic pressure is the arterial pressure while the heart rests between beats.", "AHA news 2023-05-02 what the numbers mean"),
    ]),
    ("ASM", "body composition and BMI", [
        ("number", "Body mass index is body weight in kilograms divided by height in meters squared.", "CDC Adult BMI Categories 2024"),
        ("number", "CDC: an adult BMI under 18.5 is underweight.", "CDC Adult BMI Categories 2024"),
        ("number", "CDC: an adult BMI of 25 to under 30 is overweight, and 30 or more is obesity.", "CDC Adult BMI Categories 2024"),
        ("number", "CDC: an adult BMI of 40 or more is class 3 (severe) obesity.", "CDC Adult BMI Categories 2024"),
        ("rule", "BMI cannot tell fat from muscle and bone, so a very muscular athlete can screen as overweight.", "CDC BMI FAQ 2024"),
        ("rule", "BMI does not show where body fat is located.", "CDC BMI FAQ 2024"),
        ("number", "CDC: for children and teens aged 2 to 19, a BMI at or above the 95th percentile for age and sex is obesity, and the 85th to under the 95th is overweight.", "CDC BMI FAQ 2024"),
        ("condition", "CDC: the adult BMI categories apply from age 20, whatever the person's sex or race.", "CDC Adult BMI Categories 2024"),
    ]),
    ("ASM", "heart rate and intensity", [
        ("number", "Maximum heart rate is commonly estimated as 220 minus age.", "CDC target heart rate (public-domain copy); MSD Manual table"),
        ("rule", "Take the radial pulse at the wrist with the index and middle fingers, not the thumb.", "CDC target heart rate (public-domain copy)"),
        None,  # F057 cut by the fact gate (r1)
        ("number", "Physical Activity Guidelines: moderate-intensity activity is 3.0 to 5.9 METs, and vigorous activity is 6.0 METs or more.", "PAG 2nd ed. 2018 intensity"),
    ]),
    ("ASM", "posture and corrective exercise", [
        ("rule", "ISSA: in a muscle imbalance, the overactive muscles are tight or shortened and the underactive muscles are weak or lengthened.", "ISSA blog corrective exercise programs 2024"),
        ("sequence", "ISSA corrective programs run in order: myofascial release, stretching to restore length, strengthening the weak opposing muscles, then integrating correct movement.", "ISSA blog corrective exercise programs 2024"),
        ("number", "ISSA: during self-myofascial release, pressure is held on a trigger point for 60 to 90 seconds.", "ISSA blog corrective exercise programs 2024"),
    ]),

    # ---- PRG: Program Design ----
    ("PRG", "resistance training variables", [
        ("number", "ACSM 2026: for health, train all major muscle groups at least 2 days a week at moderate to heavy loads.", "ACSM 2026 resistance training position stand deck"),
        ("number", "ACSM 2026: strength gains are greatest with loads of at least 80% of one-repetition maximum (1RM).", "ACSM 2026 resistance training position stand deck"),
        ("number", "ACSM 2026: for strength, use 2 to 3 sets of an exercise per session.", "ACSM 2026 resistance training position stand deck"),
        ("number", "ACSM 2026: for muscle growth, do at least 10 sets per muscle group per week.", "ACSM 2026 resistance training position stand deck"),
        ("number", "ACSM 2026: power training uses 30 to 70% of 1RM, moved as fast as possible in the lifting phase.", "ACSM 2026 resistance training position stand deck"),
        ("number", "ACSM 2026: power training keeps volume low, with repetitions times sets under 24 per exercise.", "ACSM 2026 resistance training position stand deck"),
        ("rule", "ACSM 2026: training to momentary failure did not consistently add gains for healthy adults.", "ACSM 2026 resistance training position stand deck"),
        None,  # F069 cut by the fact gate (r1)
        ("number", "ACSM 2009: in novice and intermediate programs, rest 1 to 2 minutes between sets for muscle hypertrophy.", "ACSM 2009 progression models position stand"),
        ("number", "ACSM 2009: intermediate and advanced lifters rest 3 to 5 minutes between heavy strength or power sets.", "ACSM 2009 progression models position stand"),
        ("number", "ACSM 2009: local muscular endurance training uses 40 to 60% of 1RM with rests of 90 seconds or less.", "ACSM 2009 progression models position stand"),
        ("number", "ACSM 2009: novices start with 1 to 3 sets per exercise.", "ACSM 2009 progression models position stand"),
        ("number", "ACSM 2009: novice and intermediate lifters train for hypertrophy at 70 to 85% of 1RM for 8 to 12 repetitions.", "ACSM 2009 progression models position stand"),
        ("number", "ACSM 2009: intermediate strength training uses a moderate speed of 1 to 2 seconds for both the lifting and lowering phases.", "ACSM 2009 progression models position stand"),
    ]),
    ("PRG", "progression and exercise order", [
        ("rule", "ACSM 2009: raise the load 2 to 10% once the client can do 1 to 2 repetitions over the target on two sessions in a row.", "ACSM 2009 progression models position stand"),
        ("rule", "ACSM 2009: use the smaller end of the load increase for small muscle groups and the larger end for large muscle groups.", "ACSM 2009 progression models position stand"),
        ("sequence", "ACSM 2009: exercises for large muscle groups come before exercises for small muscle groups.", "ACSM 2009 progression models position stand"),
        ("sequence", "ACSM 2009: multiple-joint exercises come before single-joint exercises.", "ACSM 2009 progression models position stand"),
        ("sequence", "ACSM 2026: strength exercises are placed early in the session.", "ACSM 2026 resistance training position stand deck"),
        ("rule", "ACSM 2009: alternating upper and lower body exercises, or agonist and antagonist exercises, is an accepted exercise order.", "ACSM 2009 progression models position stand"),
        ("number", "ACSM 2009: novices train each muscle group 2 to 3 days a week, and advanced lifters train 4 to 5 days a week.", "ACSM 2009 progression models position stand"),
    ]),
    ("PRG", "aerobic activity guidelines", [
        ("number", "Physical Activity Guidelines: adults do 150 to 300 minutes of moderate aerobic activity a week, or 75 to 150 minutes of vigorous activity.", "PAG 2nd ed. 2018 adults"),
        ("rule", "Physical Activity Guidelines: going beyond 300 minutes of moderate activity a week gives additional health benefits.", "PAG 2nd ed. 2018 adults"),
        ("rule", "Physical Activity Guidelines 2018: activity of any length counts toward the weekly target; the old minimum bout of 10 minutes was removed.", "PAG 2nd ed. 2018 bouts"),
        None,  # F086 cut by the fact gate (r1)
    ]),

    # ---- SPC: Special Populations ----
    ("SPC", "youth", [
        ("number", "Physical Activity Guidelines: children and teens aged 6 to 17 do 60 minutes or more of moderate to vigorous activity every day.", "PAG 2nd ed. 2018 youth"),
        ("number", "Physical Activity Guidelines: within their daily 60 minutes, children and teens do vigorous activity on at least 3 days a week.", "PAG 2nd ed. 2018 youth"),
        ("number", "Physical Activity Guidelines: children and teens do muscle-strengthening and bone-strengthening activity, each on at least 3 days a week.", "PAG 2nd ed. 2018 youth"),
    ]),
    ("SPC", "older adults, pregnancy and chronic conditions", [
        ("rule", "Physical Activity Guidelines: older adults do multicomponent activity that includes balance training as well as aerobic and muscle-strengthening work.", "PAG 2nd ed. 2018 older adults"),
        None,  # F091 cut by the fact gate (r1)
        ("number", "Physical Activity Guidelines: pregnant and postpartum women do at least 150 minutes of moderate aerobic activity a week.", "PAG 2nd ed. 2018 pregnancy"),
        ("condition", "Physical Activity Guidelines: women who habitually did vigorous activity before pregnancy can continue it during pregnancy and after delivery.", "PAG 2nd ed. 2018 pregnancy"),
        None,  # F094 cut by the fact gate (r1)
    ]),
    ("SPC", "diabetes and low blood sugar", [
        ("number", "CDC: a blood sugar below 70 mg/dL is low.", "CDC low blood sugar treatment 2024"),
        ("number", "CDC: a blood sugar below 55 mg/dL is severely low.", "CDC low blood sugar treatment 2024"),
        ("sequence", "Take 15 grams of fast carbohydrate, wait 15 minutes, then recheck blood sugar.", "CDC low blood sugar treatment 2024; ADA Hypoglycemia in Diabetes 2023"),
        ("rule", "CDC: if blood sugar is still below 70 mg/dL on the recheck, take another 15 grams of carbohydrate.", "CDC low blood sugar treatment 2024"),
        None,  # F099 cut by the fact gate (r1)
        ("number", "CDC: 4 ounces (half a cup) of juice or regular, non-diet soda gives about 15 grams of carbohydrate.", "CDC low blood sugar treatment 2024"),
        ("number", "CDC: 3 to 4 glucose tablets give about 15 grams of carbohydrate.", "CDC low blood sugar treatment 2024"),
        None,  # F102 cut by the fact gate (r1)
        None,  # F103 cut by the fact gate (r1)
    ]),

    # ---- NUT: Nutrition ----
    ("NUT", "macronutrient ranges", [
        ("number", "IOM AMDR: adults get 45 to 65% of their energy from carbohydrate.", "IOM DRI Essential Guide 2006; NASEM AMDR letter 2024"),
        ("number", "IOM AMDR: adults get 20 to 35% of their energy from fat.", "IOM DRI Essential Guide 2006; NASEM AMDR letter 2024"),
        ("number", "IOM AMDR: adults get 10 to 35% of their energy from protein.", "IOM DRI Essential Guide 2006; NASEM AMDR letter 2024"),
        None,  # F107 cut by the fact gate (r1)
        None,  # F108 cut by the fact gate (r1)
        ("number", "IOM AMDR: children and teens aged 4 to 18 get 25 to 35% of their energy from fat and 10 to 30% from protein.", "IOM DRI Essential Guide 2006; NASEM AMDR letter 2024"),
        None,  # F110 cut by the fact gate (r1)
        None,  # F111 cut by the fact gate (r1)
        None,  # F112 cut by the fact gate (r1)
    ]),
    ("NUT", "energy, protein and hydration", [
        ("number", "Carbohydrate and protein each supply 4 kcal per gram.", "UMN NCC primary energy sources (Atwater factors)"),
        ("number", "Fat supplies 9 kcal per gram.", "UMN NCC primary energy sources (Atwater factors)"),
        ("number", "Alcohol supplies 7 kcal per gram.", "UMN NCC primary energy sources (Atwater factors)"),
        ("number", "The protein RDA for adults is 0.8 g per kg of body weight per day.", "DRI protein RDA, as restated in Wolfe et al. 2017"),
    ]),
    ("NUT", "nutrition scope of practice", [
        ("rule", "ISSA: teaching a healthy client the basics of a healthy diet, food timing around workouts and hydration is generally within a trainer's scope.", "ISSA blog nutrition advice 2024"),
        ("rule", "ISSA: planning food for a disease, such as a diet to manage diabetes, is medical nutrition therapy and outside a trainer's scope.", "ISSA blog nutrition advice 2024"),
        None,  # F119 cut by the fact gate (r1)
        ("condition", "ISSA: writing an actual menu for a client may be outside a trainer's scope, depending on state law.", "ISSA blog nutrition advice 2024"),
        ("rule", "ISSA: state rules on nutrition advice vary, from no law, to title protection, to certification, to licensure.", "ISSA blog nutrition advice 2024"),
    ]),

    # ---- PRO: Professional Practice ----
    ("PRO", "stages of change and motivation", [
        ("definition", "In the precontemplation stage, a person does not yet see a need to change.", "ISSA blog behavior change 2023"),
        ("definition", "In the contemplation stage, a person weighs the pros and cons of changing and sees many barriers.", "ISSA blog behavior change 2023"),
        ("definition", "In the preparation stage, a person makes a plan and starts looking at working with a trainer.", "ISSA blog behavior change 2023"),
        None,  # F125 cut by the fact gate (r1)
        ("number", "A person reaches the maintenance stage after keeping the new behavior up for about six months.", "ISSA blog behavior change 2023"),
        ("rule", "Relapse can happen at any stage of change and does not send the person back to the beginning.", "ISSA blog behavior change 2023"),
        ("rule", "ISSA: motivational interviewing is used to help clients find their own intrinsic motivation.", "ISSA blog health coach scope 2022"),
    ]),
    ("PRO", "scope, liability and insurance", [
        ("rule", "Professional liability insurance covers claims of professional negligence, such as training advice that injures a client.", "ISSA blog liability insurance 2026"),
        ("rule", "General liability insurance covers premises and equipment claims, such as a client tripping or a machine failing.", "ISSA blog liability insurance 2026"),
        None,  # F131 cut by the fact gate (r1)
        None,  # F132 cut by the fact gate (r1)
        ("rule", "ISSA: a fitness professional may share general nutrient information but should not prescribe supplements.", "ISSA blog nutrition advice 2024; ISSA blog health coach scope 2022"),
    ]),
    # ---- Added after the fact gate (r1, 2026-12-12). Appended here so earlier ids never move. ----
    ("SCI", "joint structure and injuries", [
        ("rule", "The hip's capsular ligaments (iliofemoral, pubofemoral and ischiofemoral) tighten when the hip extends, which stabilises the hip in standing.", "OpenStax A&P 9.6 hip joint"),
        ("condition", "Both collateral ligaments of the knee are taut when the knee is fully extended, which blocks side-to-side and rotational movement between femur and tibia.", "OpenStax A&P 9.6 knee joint"),
        ("role", "Knee flexion from full extension starts when the popliteus rotates the femur laterally on the tibia, which unlocks the knee.", "OpenStax A&P 9.6 knee joint"),
        None,  # F137 cut by the fact gate (r2)
    ]),
    ("ASM", "blood pressure", [
        ("sequence", "AHA: for 30 minutes before a blood pressure reading the person avoids smoking, caffeine and exercise, then rests quietly for at least 5 minutes.", "AHA Monitoring Your Blood Pressure at Home"),
        ("number", "AHA: each time blood pressure is measured, take two readings one minute apart, with the cuff on the bare upper arm at heart level.", "AHA Monitoring Your Blood Pressure at Home"),
    ]),
    ("PRG", "resistance training variables", [
        ("number", "ACSM 2009: novice and intermediate lifters train local muscular endurance with light loads for 10 to 15 repetitions per set.", "ACSM 2009 progression models position stand"),
    ]),
    ("NUT", "macronutrient ranges", [
        ("number", "IOM DRI: the carbohydrate RDA for adults is 130 grams a day.", "IOM DRI summary table (NCBI NBK56068)"),
        ("number", "IOM DRI: the total fiber AI for adults aged 50 and under is 38 grams a day for men and 25 grams a day for women.", "IOM DRI summary table (NCBI NBK56068)"),
    ]),
    ("NUT", "energy, protein and hydration", [
        ("number", "IOM DRI: the total water AI is 3.7 litres a day for men and 2.7 litres a day for women, counting water in food as well as drinks.", "IOM DRI summary table (NCBI NBK56068)"),
        ("number", "AND, DC and ACSM 2016: during exercise, keep the body fluid deficit under 2% of body weight.", "Nutrition and Athletic Performance position 2016"),
        ("number", "AND, DC and ACSM 2016: after exercise, drink 1.25 to 1.5 litres of fluid for every kilogram of body weight lost.", "Nutrition and Athletic Performance position 2016"),
    ]),
    ("PRO", "stages of change and motivation", [
        None,  # F146 cut by the fact gate (r2)
    ]),
    # ---- Top-up after the fact gate (r2, 2026-12-12). Appended so earlier ids never move. ----
    ("SCI", "muscle fiber types", [
        None,  # F147 cut by the fact gate (top-up)
    ]),
    ("SCI", "joint structure and injuries", [
        ("condition", "A blow to the lateral side of the knee opens the medial side of the joint, stretching or tearing the tibial collateral ligament.", "OpenStax A&P 9.6 knee joint"),
        ("condition", "Repeated use of the arm, especially in abduction as in throwing, swimming or racquet sports, can tear the glenoid labrum.", "OpenStax A&P 9.6 shoulder joint"),
    ]),
    ("PRO", "stages of change and motivation", [
        ("number", "Stages of change model: a person who intends to change within the next 6 months, but has not committed to a date, is in the contemplation stage.", "NCI BRP Stages construct; Open RN Nursing Health Promotion 2025"),
        ("number", "Stages of change model: a person who commits to changing within the next 30 days is in the preparation stage.", "NCI BRP Stages construct; Open RN Nursing Health Promotion 2025"),
        None,  # F152 cut by the fact gate (top-up)
    ]),
]

# Ids count every row, so a cut fact leaves None in its place and the other ids never move.
FACTS = []
TOPICS = {}
_n = 0
for _seg, _topic, _rows in GROUPS:
    for _row in _rows:
        _n += 1
        if _row is None:
            continue
        _type, _text, _tag = _row
        _id = f"F{_n:03d}"
        FACTS.append((_id, _seg, _type, _text, _tag))
        TOPICS[_id] = _topic
