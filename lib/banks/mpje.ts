import { Question } from "@/types";
import mpjeQuestions from "@/data/mpje-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The MPJE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ mpje: mpjeQuestions as Question[] });
