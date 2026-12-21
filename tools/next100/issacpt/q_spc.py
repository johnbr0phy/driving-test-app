# Special Populations. Every key is one fact in facts.py (Physical Activity Guidelines, CDC).
import importlib.util as _u
import os as _os

_p = _os.path.join(_os.path.dirname(_os.path.realpath(__file__)), "facts.py")
_s = _u.spec_from_file_location("issacpt_facts", _p)
_m = _u.module_from_spec(_s)
_s.loader.exec_module(_m)
_SRC = {f[0]: f[4] for f in _m.FACTS}


def t(fid):
    return f"{fid} {_SRC[fid]}"


Q = [
    # youth
    ("Physical Activity Guidelines: how much moderate to vigorous activity should children aged 6 to 17 get?",
     "60 minutes or more daily", ["30 minutes or more daily", "150 minutes or more weekly", "90 minutes on school days"],
     "The Physical Activity Guidelines advise children and teens aged 6 to 17 to do 60 minutes or more of moderate to vigorous activity every day.",
     t("F087")),
    ("A 10-year-old plays 40 minutes of active soccer each day. Per the Physical Activity Guidelines, what is the daily shortfall?",
     "20 more minutes needed", ["No shortfall; target met", "50 more minutes needed", "35 more minutes needed"],
     "Children aged 6 to 17 need 60 minutes or more a day, so 40 minutes leaves a 20-minute shortfall.",
     t("F087")),
    ("Physical Activity Guidelines: on how many days a week should children's daily activity include vigorous activity?",
     "At least 3 days", ["At least 1 day", "At least 5 days", "Every day"],
     "Within their daily 60 minutes, children and teens do vigorous activity on at least 3 days a week.",
     t("F088")),
    ("Physical Activity Guidelines: how often should children and teens do bone-strengthening activity?",
     "At least 3 days a week", ["At least 2 days a week", "At least 5 days a week", "Once a week"],
     "Children and teens do bone-strengthening activity on at least 3 days a week, and muscle-strengthening activity on at least 3 days too.",
     t("F089")),
    ("Physical Activity Guidelines: which two activity types should teens each do on at least 3 days a week?",
     "Muscle- and bone-strengthening", ["Balance and flexibility work", "Flexibility and muscle work", "Balance and bone-strengthening"],
     "The Physical Activity Guidelines advise children and teens to do muscle-strengthening and bone-strengthening activity, each on at least 3 days a week.",
     t("F089")),

    # older adults, pregnancy and chronic conditions
    ("Physical Activity Guidelines: what must older adults' multicomponent activity include besides aerobic and muscle work?",
     "Balance training", ["Core endurance holds", "Interval walking", "Grip strength work"],
     "The Physical Activity Guidelines advise older adults to do multicomponent activity that includes balance training as well as aerobic and muscle-strengthening work.",
     t("F090")),
    ("Physical Activity Guidelines: which weekly plan fits an older adult's multicomponent activity?",
     "Walking, weights and balance drills", ["Walking, balance drills and stretching", "Weights, balance drills and stretching", "Walking, weights and stretching"],
     "Multicomponent activity for older adults includes balance training as well as aerobic and muscle-strengthening work.",
     t("F090")),
    ("Physical Activity Guidelines: how much moderate aerobic activity should pregnant women do each week?",
     "At least 150 minutes", ["At least 75 minutes", "At least 300 minutes", "At least 60 minutes"],
     "The Physical Activity Guidelines advise pregnant and postpartum women to do at least 150 minutes of moderate aerobic activity a week.",
     t("F092")),
    ("Physical Activity Guidelines: a pregnant client habitually ran vigorously before pregnancy. What applies now?",
     "Can continue vigorous activity", ["Must drop to moderate effort", "Must stop until after delivery", "Can start harder new sports"],
     "Women who habitually did vigorous activity before pregnancy can continue it during pregnancy and after delivery.",
     t("F093")),

    # diabetes and low blood sugar
    ("CDC: below what blood sugar level is it low?",
     "70 mg/dL", ["100 mg/dL", "55 mg/dL", "90 mg/dL"],
     "CDC classes a blood sugar below 70 mg/dL as low. Below 55 mg/dL is severely low.",
     t("F095")),
    ("A client with diabetes reads 65 mg/dL before a session. Per CDC, how is this classed?",
     "Low blood sugar", ["Normal blood sugar", "Severely low blood sugar", "High blood sugar"],
     "CDC classes a blood sugar below 70 mg/dL as low. 65 is not below 55, so it is not severely low.",
     t("F095")),
    ("CDC: below what blood sugar level is it severely low?",
     "55 mg/dL", ["70 mg/dL", "40 mg/dL", "65 mg/dL"],
     "CDC classes a blood sugar below 55 mg/dL as severely low.",
     t("F096")),
    ("A client with diabetes reads 52 mg/dL. Per CDC, which category is this?",
     "Severely low", ["Low but not severe", "Normal range", "Borderline low"],
     "CDC classes a blood sugar below 55 mg/dL as severely low.",
     t("F096")),
    ('Under American Diabetes Association guidance for mild low blood sugar in adults, when is the first recheck after carbohydrate intake?',
     "15 minutes", ["5 minutes", "30 minutes", "60 minutes"],
     'The recommended interval between taking fast-acting carbohydrate and rechecking blood sugar is 15 minutes.',
     t("F097")),
    ('What initial amount of fast-acting carbohydrate does the American Diabetes Association specify for an alert adult treating mild low blood sugar?',
     "15 grams", ["5 grams", "30 grams", "50 grams"],
     'The standard initial amount for an alert adult is 15 grams of fast-acting carbohydrate.',
     t("F097")),
    ("CDC: on the recheck, a client's blood sugar is still below 70 mg/dL. What is the next step?",
     "Take another 15 grams of carbohydrate", ["Wait 15 more minutes, then recheck", "Resume the workout at lower intensity", "Eat a protein snack instead"],
     "CDC says that if blood sugar is still below 70 mg/dL on the recheck, the person takes another 15 grams of carbohydrate.",
     t("F098")),
    ("CDC 15-15 rule: what recheck reading means another 15 grams of carbohydrate is needed?",
     "Still below 70 mg/dL", ["Still below 55 mg/dL", "Still below 100 mg/dL", "Still below 90 mg/dL"],
     "CDC repeats the 15 grams if the recheck is still below 70 mg/dL, the threshold for low blood sugar.",
     t("F098")),
    ("CDC: how much juice gives about 15 grams of carbohydrate?",
     "4 ounces (half a cup)", ["8 ounces (one cup)", "2 ounces (quarter cup)", "12 ounces (one can)"],
     "CDC lists 4 ounces, or half a cup, of juice as about 15 grams of carbohydrate.",
     t("F100")),
    ("CDC: which drink gives about 15 grams of carbohydrate for low blood sugar?",
     "4 ounces of regular soda", ["4 ounces of diet soda", "12 ounces of diet soda", "12 ounces of regular soda"],
     "CDC lists 4 ounces of regular, non-diet soda as about 15 grams of carbohydrate. Diet soda has none.",
     t("F100")),
    ("CDC: how many glucose tablets give about 15 grams of carbohydrate?",
     "3 to 4 tablets", ["1 to 2 tablets", "6 to 8 tablets", "10 to 12 tablets"],
     "CDC lists 3 to 4 glucose tablets as about 15 grams of carbohydrate.",
     t("F101")),
]

CHECKS = [(60 - 40, 20)]
