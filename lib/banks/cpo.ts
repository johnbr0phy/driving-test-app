import { Question } from "@/types";
import cpoQuestions from "@/data/cpo-pool-operator-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CPO Pool Operator bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cpo: cpoQuestions as Question[] });
