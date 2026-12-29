import { Question } from "@/types";
import calmftleQuestions from "@/data/ca-lmft-law-ethics-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The LMFT Law and Ethics bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ calmftle: calmftleQuestions as Question[] });
