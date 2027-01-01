import { Question } from "@/types";
import pemdmQuestions from "@/data/pe-machine-design-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PE Machine Design bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pemdm: pemdmQuestions as Question[] });
