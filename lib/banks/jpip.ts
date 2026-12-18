import { Question } from "@/types";
import jpipQuestions from "@/data/it-passport-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ITパスポート bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ jpip: jpipQuestions as Question[] });
