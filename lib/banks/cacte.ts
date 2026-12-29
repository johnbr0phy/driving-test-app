import { Question } from "@/types";
import cacteQuestions from "@/data/ciro-trader-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CIRO Trader bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cacte: cacteQuestions as Question[] });
