import { Question } from "@/types";
import peenvQuestions from "@/data/pe-environmental-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PE Environmental bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ peenv: peenvQuestions as Question[] });
