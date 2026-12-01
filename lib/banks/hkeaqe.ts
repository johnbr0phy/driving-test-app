import { Question } from "@/types";
import hkeaqeQuestions from "@/data/hk-eaqe-sqe-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The HK EAQE and SQE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ hkeaqe: hkeaqeQuestions as Question[] });
