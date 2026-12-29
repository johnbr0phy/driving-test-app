import { Question } from "@/types";
import cadeQuestions from "@/data/ciro-de-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CIRO DE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cade: cadeQuestions as Question[] });
