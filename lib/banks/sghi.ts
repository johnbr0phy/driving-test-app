import { Question } from "@/types";
import sghiQuestions from "@/data/sg-cmfas-hi-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CMFAS HI bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ sghi: sghiQuestions as Question[] });
