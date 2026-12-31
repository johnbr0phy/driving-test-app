import { Question } from "@/types";
import pecivilcoQuestions from "@/data/pe-civil-construction-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PE Civil Construction bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pecivilco: pecivilcoQuestions as Question[] });
