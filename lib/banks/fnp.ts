import { Question } from "@/types";
import fnpQuestions from "@/data/fnp-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FNP bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fnp: fnpQuestions as Question[] });
