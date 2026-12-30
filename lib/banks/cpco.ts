import { Question } from "@/types";
import cpcoQuestions from "@/data/cpco-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CPCO bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cpco: cpcoQuestions as Question[] });
