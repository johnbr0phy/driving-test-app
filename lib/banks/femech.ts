import { Question } from "@/types";
import femechQuestions from "@/data/fe-mechanical-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FE Mechanical bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ femech: femechQuestions as Question[] });
