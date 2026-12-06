import { Question } from "@/types";
import faaampQuestions from "@/data/faaamp-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FAA Powerplant bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ faaamp: faaampQuestions as Question[] });
