import { Question } from "@/types";
import cfeQuestions from "@/data/cfe-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CFE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cfe: cfeQuestions as Question[] });
