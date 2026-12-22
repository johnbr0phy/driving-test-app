import { Question } from "@/types";
import phcpaQuestions from "@/data/philippines-cpale-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Philippines CPALE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ phcpa: phcpaQuestions as Question[] });
