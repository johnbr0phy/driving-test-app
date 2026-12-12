import { Question } from "@/types";
import cswipQuestions from "@/data/cswip-3-1-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CSWIP 3.1 Welding Inspector bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cswip: cswipQuestions as Question[] });
