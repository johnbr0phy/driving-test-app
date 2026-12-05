import { Question } from "@/types";
import acsmcptQuestions from "@/data/acsm-cpt-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ACSM CPT bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ acsmcpt: acsmcptQuestions as Question[] });
