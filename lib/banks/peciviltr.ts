import { Question } from "@/types";
import peciviltrQuestions from "@/data/pe-civil-transportation-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PE Transportation bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ peciviltr: peciviltrQuestions as Question[] });
