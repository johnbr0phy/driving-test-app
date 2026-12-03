import { Question } from "@/types";
import txltcQuestions from "@/data/texas-ltc-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Texas License to Carry bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ txltc: txltcQuestions as Question[] });
