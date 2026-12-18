import { Question } from "@/types";
import faaiarQuestions from "@/data/faa-inspection-authorization-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FAA IAR bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ faaiar: faaiarQuestions as Question[] });
