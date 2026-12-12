import { Question } from "@/types";
import clepalgQuestions from "@/data/clep-college-algebra-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CLEP College Algebra bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ clepalg: clepalgQuestions as Question[] });
