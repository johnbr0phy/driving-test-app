# Professional Practice. Every key is one fact in facts.py (ISSA blog, NCI and Open RN on the stages of change).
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
    # stages of change and motivation
    ("ISSA: in the precontemplation stage of change, what is true of the person?",
     "Sees no need to change yet", ["Weighs pros and cons of change", "Plans to start within 30 days", "Has kept a habit for 6 months"],
     "In precontemplation a person does not yet see a need to change.",
     t("F122")),
    ("A client says, \"I don't see why I need to exercise at all.\" Which stage of change fits?",
     "Precontemplation", ["Contemplation", "Preparation", "Action"],
     "A person who does not yet see a need to change is in the precontemplation stage.",
     t("F122")),
    ("ISSA: in which stage does a person weigh the pros and cons of changing and see many barriers?",
     "Contemplation", ["Precontemplation", "Preparation", "Maintenance"],
     "In contemplation a person weighs the pros and cons of changing and sees many barriers.",
     t("F123")),
    ("Stages of change model: a client intends to change within 6 months but has set no date. Which stage is this?",
     "Contemplation stage", ["Preparation stage", "Precontemplation stage", "Action stage"],
     "Intending to change within the next 6 months without committing to a date marks the contemplation stage.",
     t("F150")),
    ("ISSA: in the preparation stage, what does a person typically do?",
     "Makes a plan and looks for a trainer", ["Keeps up a habit for 6 months", "Sees no reason to change yet", "Weighs barriers, not yet acting"],
     "In preparation a person makes a plan and starts looking at working with a trainer.",
     t("F124")),
    ("Stages of change model: a client commits to start exercising within the next 30 days. Which stage is this?",
     "Preparation", ["Contemplation", "Action", "Precontemplation"],
     "Committing to change within the next 30 days marks the preparation stage.",
     t("F151")),
    ("ISSA: after about how long of keeping up a new behavior does a person reach the maintenance stage?",
     "About six months", ["About one month", "About two years", "About two weeks"],
     "A person reaches maintenance after keeping the new behavior up for about six months.",
     t("F126")),
    ("Per ISSA, a client has trained 3 times a week for 8 months without a break. Which stage of change fits?",
     "Maintenance", ["Action", "Preparation", "Contemplation"],
     "Keeping a new behavior up for about six months or more marks the maintenance stage.",
     t("F126")),
    ("ISSA: what does a relapse do to a client's stage of change?",
     "Does not send them back to the start", ["Returns them to precontemplation", "Ends the change process for good", "Drops them one stage each time"],
     "Relapse can happen at any stage and does not send the person back to the beginning.",
     t("F127")),
    ("ISSA: a client in the maintenance stage slips back into old habits. What does ISSA say about this relapse?",
     "It can happen at any stage, not a reset", ["It returns the client to precontemplation", "It means the client was not truly ready", "It can only happen in the first months"],
     "ISSA says relapse can happen at any stage of change and does not send the person back to the beginning.",
     t("F127")),
    ('According to ISSA, what does a coach try to elicit through motivational interviewing?',
     "The client's own reasons for change", ['Rewards the client would value', 'Permission to set goals for the client', 'A promise to follow the training plan'],
     'The coach helps clients identify what drives them to change from within.',
     t("F128")),

    # scope, liability and insurance
    ("Which insurance covers a claim that a trainer's program advice injured a client?",
     "Professional liability insurance", ["General liability insurance", "Workers' compensation", "Commercial property insurance"],
     "Professional liability insurance covers claims of professional negligence, such as training advice that injures a client.",
     t("F129")),
    ("A client hopes to start training in about 4 months but has fixed no start date. Per the stages of change model, which stage is this?",
     "In contemplation", ["In preparation", "In precontemplation", "In action"],
     "Intending to change within the next 6 months without a set date is contemplation. Preparation means committing to start within the next 30 days.",
     t("F150")),
    ("A client trips over a dumbbell left on the floor. Which insurance covers the claim?",
     "General liability insurance", ["Professional liability insurance", "Disability insurance", "Personal health insurance"],
     "General liability insurance covers premises and equipment claims, such as a client tripping.",
     t("F130")),
    ("A treadmill belt fails and a client is hurt. Which insurance covers the claim?",
     "General liability", ["Professional liability", "Business interruption", "Income protection"],
     "General liability insurance covers equipment claims, such as a machine failing.",
     t("F130")),
    ("A client is hurt on a working rowing machine after the trainer set an unsafe workload. Which insurance covers the claim?",
     "Professional liability", ["General liability", "Product liability", "Workers' compensation"],
     "The claim is about the trainer's advice, not the machine, so professional liability covers it. General liability covers premises and equipment claims, such as a machine failing.",
     t("F129")),
]
