import { Question } from "@/types";
import calpccleQuestions from "@/data/ca-lpcc-law-ethics-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The California LPCC Law and Ethics bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ calpccle: calpccleQuestions as Question[] });
