import { Question } from "@/types";
import foundreadingQuestions from "@/data/foundations-of-reading-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Foundations of Reading bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ foundreading: foundreadingQuestions as Question[] });
