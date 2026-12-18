import { Question } from "@/types";
import faaadxQuestions from "@/data/faa-aircraft-dispatcher-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FAA ADX bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ faaadx: faaadxQuestions as Question[] });
