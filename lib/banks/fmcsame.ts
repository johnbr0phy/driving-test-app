import { Question } from "@/types";
import fmcsameQuestions from "@/data/fmcsa-medical-examiner-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FMCSA Medical Examiner bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fmcsame: fmcsameQuestions as Question[] });
