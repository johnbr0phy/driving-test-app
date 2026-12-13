import { Question } from "@/types";
import sgm8aQuestions from "@/data/sgm8a-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CMFAS M8A bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ sgm8a: sgm8aQuestions as Question[] });
