import { Question } from "@/types";
import paraproQuestions from "@/data/parapro-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ParaPro bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ parapro: paraproQuestions as Question[] });
